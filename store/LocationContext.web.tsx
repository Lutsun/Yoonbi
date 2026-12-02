import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';

// Version navigateur de la position de l'utilisateur (même API que
// LocationContext.tsx). Elle parle directement à l'API Geolocation au lieu de
// passer par expo-location, dont la version web :
//   - plante si navigator.permissions n'existe pas (anciens Safari) ;
//   - suit la position sans gestion d'erreur ni délai, ce qui laissait l'app
//     bloquée sur « Recherche de votre position… » à la moindre lenteur du GPS.
//
// Ici : la demande d'autorisation passe par la boîte de dialogue du navigateur,
// une position approximative (réseau, Wi-Fi) s'affiche tout de suite si le GPS
// tarde, et une erreur passagère (délai, signal) ne coupe jamais le suivi.

export type LocationStatus = 'checking' | 'needs-permission' | 'denied' | 'services-off' | 'locating' | 'ready';

export type UserPosition = {
  latitude: number;
  longitude: number;
  accuracy: number | null;
  heading: number | null;
  timestamp: number;
};

type LocationContextValue = {
  status: LocationStatus;
  position: UserPosition | null;
  precise: boolean;
  request: () => Promise<void>;
  /** « Réessayer » sur la carte : peut recharger la page (voir RELOADS_TO_RETRY). */
  retry: () => Promise<void>;
};

const LocationContext = createContext<LocationContextValue | undefined>(undefined);

// Au-delà, la position vient du réseau plutôt que du GPS : on la garde
// (mieux que rien) mais on la signale comme imprécise.
const PRECISE_METERS = 150;

function toPosition(p: GeolocationPosition): UserPosition {
  return {
    latitude: p.coords.latitude,
    longitude: p.coords.longitude,
    accuracy: p.coords.accuracy ?? null,
    heading: p.coords.heading != null && !Number.isNaN(p.coords.heading) && p.coords.heading >= 0 ? p.coords.heading : null,
    timestamp: p.timestamp,
  };
}

const geo = typeof navigator !== 'undefined' ? navigator.geolocation : undefined;

// Safari garde un refus en mémoire jusqu'au rechargement de la page. Après
// deux refus (vérifié sous iOS 26), il ne redemande plus du tout pour ce site,
// même rechargé et même si son réglage affiche « Demander » : il faut mettre
// Position sur « Autoriser » dans le menu de la page, puis recharger.
const IS_SAFARI =
  typeof navigator !== 'undefined' &&
  /Safari/.test(navigator.userAgent) &&
  !/Chrome|Chromium|CriOS|FxiOS|EdgiOS|Android/.test(navigator.userAgent);
const IS_IOS =
  typeof navigator !== 'undefined' &&
  (/iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1));
const RELOADS_TO_RETRY = IS_SAFARI || IS_IOS;

// Marque posée juste avant de recharger la page pour réessayer : au retour,
// on redemande la position aussitôt.
const RETRY_KEY = 'yoonbi:geo-retry';

// Le temps minimum pendant lequel « Recherche de votre position… » reste
// affiché après un appui sur « Réessayer », pour que l'appui se voie.
const MIN_FEEDBACK_MS = 900;
// Si le navigateur ne répond jamais (boîte de dialogue ignorée, bug Safari),
// on rend la main au lieu de chercher indéfiniment.
const WATCHDOG_MS = 20_000;

function readFlag(key: string): boolean {
  try {
    const v = sessionStorage.getItem(key);
    if (v) sessionStorage.removeItem(key);
    return v != null;
  } catch {
    return false;
  }
}
function writeFlag(key: string) {
  try {
    sessionStorage.setItem(key, String(Date.now()));
  } catch {}
}

export function LocationProvider({ children }: { children: React.ReactNode }) {
  const [status, setStatus] = useState<LocationStatus>('checking');
  const [position, setPosition] = useState<UserPosition | null>(null);
  const watchId = useRef<number | null>(null);
  const hasFix = useRef(false);
  // Un refus a déjà été reçu dans cette page (voir IS_SAFARI plus haut).
  const wasDenied = useRef(false);
  // Moment du dernier appui sur « Réessayer » : un échec arrivé trop vite
  // n'est affiché qu'après MIN_FEEDBACK_MS.
  const tappedAt = useRef(0);
  const delayed = useRef<ReturnType<typeof setTimeout> | null>(null);
  const watchdog = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimers = useCallback(() => {
    if (delayed.current) clearTimeout(delayed.current);
    if (watchdog.current) clearTimeout(watchdog.current);
    delayed.current = null;
    watchdog.current = null;
  }, []);

  // Affiche un état d'échec, pas avant MIN_FEEDBACK_MS après l'appui.
  const fail = useCallback((next: LocationStatus) => {
    if (delayed.current) clearTimeout(delayed.current);
    const wait = Math.max(0, tappedAt.current + MIN_FEEDBACK_MS - Date.now());
    if (wait === 0) {
      setStatus(next);
      return;
    }
    delayed.current = setTimeout(() => {
      delayed.current = null;
      if (!hasFix.current) setStatus(next);
    }, wait);
  }, []);

  const accept = useCallback((p: GeolocationPosition) => {
    const next = toPosition(p);
    setPosition((current) => {
      // Une position approximative ne remplace pas une position GPS récente.
      if (
        current &&
        current.accuracy != null &&
        next.accuracy != null &&
        next.accuracy > current.accuracy * 4 &&
        next.timestamp - current.timestamp < 30_000
      ) {
        return current;
      }
      return next;
    });
    hasFix.current = true;
    wasDenied.current = false;
    clearTimers();
    setStatus('ready');
  }, [clearTimers]);

  const stop = useCallback(() => {
    if (watchId.current != null) geo?.clearWatch(watchId.current);
    watchId.current = null;
  }, []);

  const onError = useCallback(
    (e: GeolocationPositionError) => {
      // Codes de l'API Geolocation : 1 refusé, 2 indisponible, 3 délai.
      if (e.code === 1) {
        stop();
        hasFix.current = false;
        wasDenied.current = true;
        if (watchdog.current) clearTimeout(watchdog.current);
        setPosition(null);
        fail('denied');
        return;
      }
      // Indisponible ou délai dépassé alors qu'on n'a encore aucune position
      // (sur iPhone : localisation coupée pour les sites Safari) : on le dit,
      // au lieu de rester sur « Recherche de votre position… ». Le suivi
      // continue : si une position arrive, la carte repart d'elle-même.
      if (!hasFix.current) fail('services-off');
    },
    [stop, fail],
  );

  const start = useCallback(() => {
    if (!geo) {
      setStatus('services-off');
      return;
    }
    setStatus((s) => (s === 'ready' ? s : 'locating'));
    // 1. Une première position rapide, même approximative (réseau, Wi-Fi).
    geo.getCurrentPosition(accept, onError, { enableHighAccuracy: false, maximumAge: 5 * 60_000, timeout: 15_000 });
    // 2. Puis le suivi précis, pour le guidage.
    if (watchId.current == null) {
      watchId.current = geo.watchPosition(accept, onError, {
        enableHighAccuracy: true,
        maximumAge: 5_000,
        timeout: 20_000,
      });
    }
    // 3. Filet de sécurité : sans aucune réponse, on propose de réessayer.
    if (watchdog.current) clearTimeout(watchdog.current);
    watchdog.current = setTimeout(() => {
      watchdog.current = null;
      if (!hasFix.current) setStatus((s) => (s === 'locating' || s === 'checking' ? 'needs-permission' : s));
    }, WATCHDOG_MS);
  }, [accept, onError]);

  // État de l'autorisation sans afficher de boîte de dialogue. Sans API
  // Permissions (anciens Safari), on considère que la question reste à poser.
  const readPermission = useCallback(async (): Promise<PermissionState | 'unknown'> => {
    try {
      const p = await navigator.permissions?.query({ name: 'geolocation' as PermissionName });
      return p?.state ?? 'unknown';
    } catch {
      return 'unknown';
    }
  }, []);

  const evaluate = useCallback(async () => {
    if (!geo) {
      setStatus('services-off');
      return;
    }
    const state = await readPermission();
    if (state === 'granted') start();
    else if (state === 'denied') {
      stop();
      hasFix.current = false;
      wasDenied.current = true;
      setStatus('denied');
    } else if (watchId.current == null && !hasFix.current) {
      // Safari sur iPhone répond « à demander » même après un « Autoriser »
      // pour cette visite : tant que le suivi tourne, on ne touche à rien.
      setStatus('needs-permission');
    }
  }, [readPermission, start, stop]);

  // Demander la position, directement dans le geste de l'utilisateur (sans
  // vérification préalable, que Safari sur iPhone gère mal). L'appui se voit
  // toujours : « Recherche de votre position… » s'affiche aussitôt.
  const request = useCallback(async () => {
    if (!geo) {
      setStatus('services-off');
      return;
    }
    clearTimers();
    tappedAt.current = Date.now();
    setStatus((s) => (s === 'ready' ? s : 'locating'));

    stop();
    start();
  }, [clearTimers, start, stop]);

  // Safari a déjà refusé dans cette page : il refusera encore sans rien
  // demander, même si l'accès vient d'être rétabli. Seul un rechargement efface
  // ce refus ; la demande repart au retour. Réservé à la carte : ailleurs, un
  // rechargement effacerait ce que l'utilisateur est en train de saisir.
  const retry = useCallback(async () => {
    if (!geo || !wasDenied.current || !RELOADS_TO_RETRY) return request();
    clearTimers();
    setStatus('locating');
    writeFlag(RETRY_KEY);
    setTimeout(() => window.location.reload(), 350);
  }, [clearTimers, request]);

  useEffect(() => {
    // Retour d'un rechargement demandé par « Réessayer » : on redemande la
    // position sans attendre (c'est la suite du geste de l'utilisateur).
    if (readFlag(RETRY_KEY)) {
      tappedAt.current = Date.now();
      start();
    } else {
      evaluate();
    }

    // Si l'utilisateur change l'autorisation depuis la barre d'adresse, on
    // suit le changement sans recharger la page.
    let perm: PermissionStatus | undefined;
    const onChange = () => evaluate();
    navigator.permissions
      ?.query({ name: 'geolocation' as PermissionName })
      .then((p) => {
        perm = p;
        p.addEventListener?.('change', onChange);
      })
      .catch(() => {});

    // Retour sur l'onglet : on relance le suivi s'il a été coupé.
    const onVisible = () => {
      if (document.visibilityState === 'visible') evaluate();
    };
    document.addEventListener('visibilitychange', onVisible);

    return () => {
      perm?.removeEventListener?.('change', onChange);
      document.removeEventListener('visibilitychange', onVisible);
      clearTimers();
      stop();
    };
  }, [evaluate, start, stop, clearTimers]);

  const precise = position?.accuracy == null || position.accuracy <= PRECISE_METERS;

  const value = useMemo<LocationContextValue>(
    () => ({ status, position, precise, request, retry }),
    [status, position, precise, request, retry],
  );

  return <LocationContext.Provider value={value}>{children}</LocationContext.Provider>;
}

export function useUserLocation(): LocationContextValue {
  const ctx = useContext(LocationContext);
  if (!ctx) throw new Error('useUserLocation must be used within a LocationProvider');
  return ctx;
}
