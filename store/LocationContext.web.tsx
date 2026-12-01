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

export function LocationProvider({ children }: { children: React.ReactNode }) {
  const [status, setStatus] = useState<LocationStatus>('checking');
  const [position, setPosition] = useState<UserPosition | null>(null);
  const watchId = useRef<number | null>(null);
  const hasFix = useRef(false);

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
    setStatus('ready');
  }, []);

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
        setPosition(null);
        setStatus('denied');
        return;
      }
      // Indisponible ou délai dépassé alors qu'on n'a encore aucune position
      // (sur iPhone : localisation coupée pour les sites Safari) : on le dit,
      // au lieu de rester sur « Recherche de votre position… ». Le suivi
      // continue : si une position arrive, la carte repart d'elle-même.
      if (!hasFix.current) setStatus('services-off');
    },
    [stop],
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
      setStatus('denied');
    } else if (watchId.current == null && !hasFix.current) {
      // Safari sur iPhone répond « à demander » même après un « Autoriser »
      // pour cette visite : tant que le suivi tourne, on ne touche à rien.
      setStatus('needs-permission');
    }
  }, [readPermission, start, stop]);

  // Demander la position, directement dans le geste de l'utilisateur (sans
  // vérification préalable, que Safari sur iPhone gère mal) : le navigateur
  // affiche sa boîte de dialogue s'il le peut, sinon répond « refusé » et le
  // message explique comment rétablir l'accès.
  const request = useCallback(async () => {
    if (!geo) {
      setStatus('services-off');
      return;
    }
    stop();
    start();
  }, [start, stop]);

  useEffect(() => {
    evaluate();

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
      stop();
    };
  }, [evaluate, stop]);

  const precise = position?.accuracy == null || position.accuracy <= PRECISE_METERS;

  const value = useMemo<LocationContextValue>(
    () => ({ status, position, precise, request }),
    [status, position, precise, request],
  );

  return <LocationContext.Provider value={value}>{children}</LocationContext.Provider>;
}

export function useUserLocation(): LocationContextValue {
  const ctx = useContext(LocationContext);
  if (!ctx) throw new Error('useUserLocation must be used within a LocationProvider');
  return ctx;
}
