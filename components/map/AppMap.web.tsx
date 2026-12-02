// La carte de l'app dans un navigateur (version web de Yoonbi).
//
// react-native-maps n'existe pas sur le web : ce fichier en reprend les
// composants utilisés par l'app (MapView, Marker, Callout, Polyline) et les
// méthodes de caméra (animateToRegion, animateCamera, fitToCoordinates) sur
// Leaflet, avec les fonds de carte CARTO (données © OpenStreetMap). Les
// pastilles d'arrêts et de lieux sont les MÊMES composants React que sur
// téléphone, affichés dans les marqueurs Leaflet : le design est identique.

import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import React, {
  createContext,
  forwardRef,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import { createPortal } from 'react-dom';
import { StyleProp, View, ViewStyle } from 'react-native';
import { useUserLocation } from '../../store/LocationContext';
import { MapContainer, Pane, Polyline as LeafletPolyline, TileLayer, useMap, useMapEvents } from 'react-leaflet';

export type LatLng = { latitude: number; longitude: number };
export type Region = LatLng & { latitudeDelta: number; longitudeDelta: number };

type EdgePadding = { top: number; right: number; bottom: number; left: number };

export type MapViewHandle = {
  animateToRegion: (region: Region, duration?: number) => void;
  animateCamera: (camera: { center?: LatLng; zoom?: number; heading?: number }, opts?: { duration?: number }) => void;
  fitToCoordinates: (coords: LatLng[], opts?: { edgePadding?: EdgePadding; animated?: boolean }) => void;
};

// Fond de carte OpenStreetMap (le même que la console d'administration). En
// mode sombre, il est inversé par un filtre CSS : pas de second service de
// tuiles, pas de clé d'API.
const TILES = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
const ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';
const DARK_TILES_CLASS = 'yoonbi-dark-tiles';

if (typeof document !== 'undefined' && !document.getElementById(DARK_TILES_CLASS)) {
  const style = document.createElement('style');
  style.id = DARK_TILES_CLASS;
  // Filtre posé sur chaque tuile, pas sur tout le calque : le navigateur ne le
  // calcule qu'une fois par tuile, au lieu de le recalculer sur tout l'écran à
  // chaque image pendant un déplacement (saccades sur téléphone).
  style.textContent = `.${DARK_TILES_CLASS} .leaflet-tile { filter: invert(1) hue-rotate(180deg) brightness(0.9) contrast(0.9) saturate(0.6); }`;
  document.head.appendChild(style);
}

// Couches superposées : tracés (1 à 3), puis lieux, puis arrêts au-dessus.
const ROUTE_PANES = [1, 2, 3];

function zoomForDelta(longitudeDelta: number): number {
  const width = typeof window !== 'undefined' ? window.innerWidth : 400;
  return Math.max(3, Math.min(18, Math.log2((360 * width) / (256 * longitudeDelta))));
}

function regionOf(map: L.Map): Region {
  const b = map.getBounds();
  const c = map.getCenter();
  return {
    latitude: c.lat,
    longitude: c.lng,
    latitudeDelta: b.getNorth() - b.getSouth(),
    longitudeDelta: b.getEast() - b.getWest(),
  };
}

const MapReadyContext = createContext<L.Map | null>(null);

// Branche les événements et les méthodes de caméra sur la carte Leaflet.
const Bridge = forwardRef<
  MapViewHandle,
  {
    onPanDrag?: () => void;
    onRegionChangeComplete?: (region: Region) => void;
    onMapReady?: () => void;
    onMap: (map: L.Map) => void;
  }
>(function Bridge({ onPanDrag, onRegionChangeComplete, onMapReady, onMap }, ref) {
  const map = useMap();
  useMapEvents({
    dragstart: () => onPanDrag?.(),
    moveend: () => onRegionChangeComplete?.(regionOf(map)),
  });
  useEffect(() => {
    onMap(map);
    onMapReady?.();
    onRegionChangeComplete?.(regionOf(map));
    // La carte peut naître dans un conteneur pas encore dimensionné.
    const timer = setTimeout(() => map.invalidateSize(), 100);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [map]);

  // Une carte cachée (écran recouvert par un autre) mesure 0 × 0 : Leaflet y
  // calcule un centre « NaN » et lève une erreur qui vide toute la page. Le
  // mouvement attend donc que la carte soit visible ; seul le dernier compte.
  const pendingRef = useRef<(() => void) | null>(null);
  const move = useCallback(
    (action: () => void) => {
      const el = map.getContainer();
      if (el.clientWidth === 0 || el.clientHeight === 0) {
        pendingRef.current = action;
        return;
      }
      pendingRef.current = null;
      map.invalidateSize();
      action();
    },
    [map]
  );

  useEffect(() => {
    if (typeof ResizeObserver === 'undefined') return;
    const el = map.getContainer();
    const observer = new ResizeObserver(() => {
      if (el.clientWidth === 0 || el.clientHeight === 0) return;
      map.invalidateSize();
      const action = pendingRef.current;
      pendingRef.current = null;
      action?.();
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [map]);

  useImperativeHandle(
    ref,
    () => ({
      animateToRegion: (region, duration = 500) => {
        move(() =>
          map.flyToBounds(
            [
              [region.latitude - region.latitudeDelta / 2, region.longitude - region.longitudeDelta / 2],
              [region.latitude + region.latitudeDelta / 2, region.longitude + region.longitudeDelta / 2],
            ],
            { duration: duration / 1000 }
          )
        );
      },
      animateCamera: (camera, opts) => {
        move(() => {
          const center = camera.center ? L.latLng(camera.center.latitude, camera.center.longitude) : map.getCenter();
          map.flyTo(center, camera.zoom ?? map.getZoom(), { duration: (opts?.duration ?? 500) / 1000 });
        });
      },
      fitToCoordinates: (coords, opts) => {
        if (coords.length === 0) return;
        move(() => {
          const p = opts?.edgePadding ?? { top: 40, right: 40, bottom: 40, left: 40 };
          // Fenêtre basse : les marges ne doivent pas dépasser la carte.
          const size = map.getSize();
          const kx = Math.min(1, (size.x * 0.7) / Math.max(1, p.left + p.right));
          const ky = Math.min(1, (size.y * 0.7) / Math.max(1, p.top + p.bottom));
          map.fitBounds(L.latLngBounds(coords.map((c) => [c.latitude, c.longitude] as [number, number])), {
            paddingTopLeft: [p.left * kx, p.top * ky],
            paddingBottomRight: [p.right * kx, p.bottom * ky],
            animate: opts?.animated ?? true,
          });
        });
      },
    }),
    [map, move]
  );
  return null;
});

// Le point bleu de l'utilisateur, comme sur téléphone. La position vient du
// même fournisseur que le reste de l'app (store/LocationContext) : une seule
// demande d'autorisation au navigateur, et le point est exactement là où le
// planificateur et le guidage croient que vous êtes.
const USER_DOT_HTML =
  '<div style="width:18px;height:18px;border-radius:50%;background:#1A73E8;border:3px solid #FFFFFF;' +
  'box-shadow:0 0 0 6px rgba(26,115,232,0.22),0 1px 4px rgba(0,0,0,0.35);box-sizing:border-box"></div>';

function UserLocation() {
  const map = useMap();
  const { position } = useUserLocation();
  const dotRef = useRef<L.Marker | null>(null);
  const haloRef = useRef<L.Circle | null>(null);

  useEffect(() => {
    if (!position) {
      dotRef.current?.remove();
      haloRef.current?.remove();
      dotRef.current = null;
      haloRef.current = null;
      return;
    }
    const at = L.latLng(position.latitude, position.longitude);
    // Zone d'incertitude, comme Google Maps : seulement si elle est grande
    // (position approximative), sinon elle encombre la carte.
    const radius = position.accuracy ?? 0;
    if (!dotRef.current) {
      dotRef.current = L.marker(at, {
        icon: L.divIcon({ html: USER_DOT_HTML, className: '', iconSize: [18, 18], iconAnchor: [9, 9] }),
        // Toujours au-dessus des arrêts et des lieux.
        zIndexOffset: 100000,
        interactive: false,
        keyboard: false,
      }).addTo(map);
    } else {
      dotRef.current.setLatLng(at);
    }
    if (radius > 30) {
      if (!haloRef.current) {
        haloRef.current = L.circle(at, {
          radius,
          pane: 'user',
          color: '#1A73E8',
          weight: 1,
          opacity: 0.4,
          fillColor: '#1A73E8',
          fillOpacity: 0.1,
          interactive: false,
        }).addTo(map);
      } else {
        haloRef.current.setLatLng(at).setRadius(radius);
      }
    } else {
      haloRef.current?.remove();
      haloRef.current = null;
    }
  }, [map, position]);

  useEffect(
    () => () => {
      dotRef.current?.remove();
      haloRef.current?.remove();
    },
    []
  );
  return null;
}

type MapViewProps = {
  style?: StyleProp<ViewStyle>;
  initialRegion?: Region;
  showsUserLocation?: boolean;
  userInterfaceStyle?: 'light' | 'dark';
  onPanDrag?: () => void;
  onRegionChangeComplete?: (region: Region) => void;
  onMapReady?: () => void;
  children?: ReactNode;
  // Options propres aux cartes natives, sans effet ici.
  showsMyLocationButton?: boolean;
  showsCompass?: boolean;
  showsPointsOfInterests?: boolean;
};

const MapView = forwardRef<MapViewHandle, MapViewProps>(function MapView(
  { style, initialRegion, showsUserLocation, userInterfaceStyle, onPanDrag, onRegionChangeComplete, onMapReady, children },
  ref
) {
  const [map, setMap] = useState<L.Map | null>(null);
  const region = initialRegion ?? { latitude: 14.7374, longitude: -17.4265, latitudeDelta: 0.03, longitudeDelta: 0.03 };
  const dark = userInterfaceStyle === 'dark';

  return (
    <View style={style}>
      <MapContainer
        center={[region.latitude, region.longitude]}
        zoom={Math.round(zoomForDelta(region.longitudeDelta))}
        // Zooms entiers : à un zoom intermédiaire, les tuiles sont étirées
        // (floues) et redessinées sans cesse. Molette plus douce sur ordinateur.
        zoomSnap={1}
        wheelPxPerZoomLevel={90}
        zoomControl={false}
        className={dark ? DARK_TILES_CLASS : undefined}
        style={{ width: '100%', height: '100%', background: dark ? '#0C1017' : '#F2F4F7' }}
      >
        <TileLayer
          url={TILES}
          attribution={ATTRIBUTION}
          maxZoom={19}
          // Sur téléphone, Leaflet attend par défaut la fin du geste pour
          // charger les tuiles : on voyait des trous gris en glissant la carte.
          updateWhenIdle={false}
          keepBuffer={4}
        />
        {ROUTE_PANES.map((z) => (
          <Pane key={z} name={`route-${z}`} style={{ zIndex: 400 + z }} />
        ))}
        <Pane name="user" style={{ zIndex: 450 }} />
        <Bridge
          ref={ref}
          onPanDrag={onPanDrag}
          onRegionChangeComplete={onRegionChangeComplete}
          onMapReady={onMapReady}
          onMap={setMap}
        />
        {showsUserLocation && <UserLocation />}
        <MapReadyContext.Provider value={map}>{map && children}</MapReadyContext.Provider>
      </MapContainer>
    </View>
  );
});

export default MapView;

// --- Marqueurs -----------------------------------------------------------------

type CalloutProps = { children?: ReactNode; onPress?: () => void; tooltip?: boolean };

// Bulle d'information d'un marqueur : rendue par Marker dans une popup Leaflet.
export function Callout(_props: CalloutProps) {
  return null;
}

type MarkerProps = {
  coordinate: LatLng;
  anchor?: { x: number; y: number };
  zIndex?: number;
  children?: ReactNode;
};

export const Marker = React.memo(MarkerImpl);

function MarkerImpl({ coordinate, anchor = { x: 0.5, y: 0.5 }, zIndex = 0, children }: MarkerProps) {
  const map = useContext(MapReadyContext);
  const markerRef = useRef<L.Marker | null>(null);
  const [iconEl, setIconEl] = useState<HTMLElement | null>(null);
  const [popupEl, setPopupEl] = useState<HTMLElement | null>(null);

  const items = React.Children.toArray(children) as React.ReactElement[];
  const callout = items.find((child) => child?.type === Callout) as React.ReactElement<CalloutProps> | undefined;
  const content = items.filter((child) => child !== callout);

  useEffect(() => {
    if (!map) return;
    const marker = L.marker([coordinate.latitude, coordinate.longitude], {
      icon: L.divIcon({ html: '', className: '', iconSize: [0, 0] }),
      zIndexOffset: zIndex * 1000,
    }).addTo(map);
    markerRef.current = marker;
    setIconEl(marker.getElement() ?? null);
    return () => {
      marker.remove();
      markerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [map]);

  useEffect(() => {
    markerRef.current?.setLatLng([coordinate.latitude, coordinate.longitude]);
  }, [coordinate.latitude, coordinate.longitude]);

  useEffect(() => {
    markerRef.current?.setZIndexOffset(zIndex * 1000);
  }, [zIndex]);

  const hasCallout = !!callout;
  useEffect(() => {
    const marker = markerRef.current;
    if (!marker || !hasCallout) return;
    const el = document.createElement('div');
    marker.bindPopup(el, { closeButton: false, offset: [0, -10] });
    setPopupEl(el);
    return () => {
      marker.unbindPopup();
      setPopupEl(null);
    };
  }, [hasCallout, iconEl]);

  return (
    <>
      {iconEl &&
        createPortal(
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              transform: `translate(${-anchor.x * 100}%, ${-anchor.y * 100}%)`,
              whiteSpace: 'nowrap',
              cursor: hasCallout ? 'pointer' : 'default',
            }}
          >
            {content}
          </div>,
          iconEl
        )}
      {popupEl &&
        callout &&
        createPortal(
          <div
            onClick={callout.props.onPress}
            style={{ cursor: callout.props.onPress ? 'pointer' : 'default' }}
          >
            {callout.props.children}
          </div>,
          popupEl
        )}
    </>
  );
}

// --- Tracés --------------------------------------------------------------------

type PolylineProps = {
  coordinates: LatLng[];
  strokeColor?: string;
  strokeWidth?: number;
  lineDashPattern?: number[];
  lineCap?: 'butt' | 'round' | 'square';
  zIndex?: number;
};

export function Polyline({ coordinates, strokeColor, strokeWidth = 4, lineDashPattern, lineCap, zIndex = 1 }: PolylineProps) {
  const map = useContext(MapReadyContext);
  if (!map || !strokeColor || strokeColor === 'transparent' || coordinates.length < 2) return null;
  return (
    <LeafletPolyline
      positions={coordinates.map((c) => [c.latitude, c.longitude] as [number, number])}
      pane={`route-${Math.min(3, Math.max(1, zIndex))}`}
      pathOptions={{
        color: strokeColor,
        weight: strokeWidth,
        opacity: 1,
        lineCap: lineCap ?? 'round',
        lineJoin: 'round',
        dashArray: lineDashPattern?.join(' '),
      }}
    />
  );
}
