import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
  Keyboard,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import ScreenHeader from '../../components/ui/ScreenHeader';
import PrimaryButton from '../../components/ui/PrimaryButton';
import { Fonts, Radii, Spacing, Palette } from '../../constants/theme';
import { useColors } from '../../store/ThemeContext';
import { getNearbyStops, searchStops } from '../../services/transit';
import { searchPlaces } from '../../services/places';
import { POPULAR_PLACES, searchMapPlaces } from '../../services/mapPlaces';
import { searchKey } from '../../utils/text';
import { planJourney } from '../../services/journey';
import { useUserLocation } from '../../store/LocationContext';
import { useTrip } from '../../store/TripContext';
import { useAuth } from '../../store/AuthContext';
import { Stop } from '../../types/transit';
import { formatDistance } from '../../utils/eta';

type Field = 'origin' | 'destination';
type Outcome = 'none' | 'no-path' | 'same-stop' | 'no-service' | 'error' | 'no-location';

const OUTCOME_MESSAGE: Record<Exclude<Outcome, 'none'>, string> = {
  'no-path': 'Ces deux arrêts ne sont pas encore reliés dans le réseau Yoonbi.',
  'same-stop': 'Le départ et la destination sont le même arrêt.',
  'no-service': 'Les lignes qui font ce trajet ne circulent pas à cette heure. Réessayez aux heures de service.',
  error: 'Impossible de calculer l’itinéraire. Vérifiez votre connexion.',
  'no-location': 'Activez la localisation pour partir de votre position exacte.',
};

const PLACE_ICONS: Record<string, keyof typeof Ionicons.glyphMap> = {
  home: 'home',
  work: 'briefcase',
  hospital: 'medkit',
  pharmacy: 'medical',
  townhall: 'business',
  market: 'basket',
  school: 'school',
  worship: 'star-outline',
  police: 'shield',
  bank: 'card',
  station: 'train',
  sport: 'football',
  food: 'restaurant',
  hotel: 'bed',
  sight: 'camera',
  shopping: 'bag-handle',
};

function placeIcon(category?: string): keyof typeof Ionicons.glyphMap {
  return (category && PLACE_ICONS[category]) || 'location';
}

// Domicile et travail enregistrés (store/AuthContext, réglés depuis le
// profil) — présentés comme deux raccourcis, pas comme des lieux parmi
// d'autres : le nom affiché est le rôle (« Domicile »), le sous-titre est
// l'adresse enregistrée.
function savedPlaceShortcuts(user: ReturnType<typeof useAuth>['user']): Stop[] {
  const shortcuts: Stop[] = [];
  if (user?.home) {
    shortcuts.push({
      id: 'saved-home',
      name: 'Domicile',
      subtitle: user.home.label,
      category: 'home',
      isPlace: true,
      latitude: user.home.latitude,
      longitude: user.home.longitude,
    });
  }
  if (user?.work) {
    shortcuts.push({
      id: 'saved-work',
      name: 'Travail',
      subtitle: user.work.label,
      category: 'work',
      isPlace: true,
      latitude: user.work.latitude,
      longitude: user.work.longitude,
    });
  }
  return shortcuts;
}

export default function ItineraryScreen() {
  const router = useRouter();
  const c = useColors();
  const styles = useMemo(() => createStyles(c), [c]);
  const { setPendingTrip } = useTrip();
  // Ouvert depuis un lieu de la carte (« Y aller ») : destination déjà choisie.
  const params = useLocalSearchParams<{
    destId?: string;
    destName?: string;
    destLat?: string;
    destLng?: string;
    destCategory?: string;
    destSubtitle?: string;
  }>();

  const [origin, setOrigin] = useState<Stop | null>(null);
  const [destination, setDestination] = useState<Stop | null>(() =>
    params.destId && params.destName && params.destLat && params.destLng
      ? {
          id: params.destId,
          name: params.destName,
          latitude: Number(params.destLat),
          longitude: Number(params.destLng),
          category: params.destCategory,
          subtitle: params.destSubtitle,
          isPlace: true,
        }
      : null
  );
  const [originText, setOriginText] = useState('');
  const [destinationText, setDestinationText] = useState(params.destName ?? '');
  const [activeField, setActiveField] = useState<Field | null>(params.destId ? null : 'destination');
  const [results, setResults] = useState<Stop[]>([]);
  const [suggestions, setSuggestions] = useState<Stop[]>([]);
  const [loading, setLoading] = useState(false);
  const [outcome, setOutcome] = useState<Outcome>('none');
  // Précision propre à ce résultat (quelle ligne, quand elle reprend).
  const [outcomeDetail, setOutcomeDetail] = useState<string | null>(null);

  const { user } = useAuth();
  // Position GPS réelle, partagée avec la carte (store/LocationContext).
  const { status: locationStatus, position, request: requestLocation } = useUserLocation();
  // Le départ est « Ma position » : le trajet partira des coordonnées exactes
  // de l'utilisateur, pas d'un arrêt choisi à sa place.
  const [originIsUser, setOriginIsUser] = useState(false);
  const locatingMe = originIsUser && !position;

  const debounceRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    const text = activeField === 'origin' ? originText : destinationText;
    if (!activeField || !text.trim()) {
      setResults([]);
      return;
    }
    clearTimeout(debounceRef.current);
    // Les lieux (mairie, hôpital…) ne servent que de destination ; Nominatim
    // impose une requête par seconde au plus, d'où l'anti-rebond plus long.
    const withPlaces = activeField === 'destination';
    debounceRef.current = setTimeout(() => {
      // Les lieux de la carte (restaurants, monuments…) d'abord : instantanés
      // et hors ligne ; Nominatim complète avec le reste du Sénégal.
      const local = withPlaces ? searchMapPlaces(text, 5) : [];
      Promise.all([
        searchStops(text).catch(() => [] as Stop[]),
        withPlaces ? searchPlaces(text).catch(() => [] as Stop[]) : Promise.resolve([] as Stop[]),
      ]).then(([stopsFound, placesFound]) => {
        const known = new Set(local.map((p) => searchKey(p.name)));
        const others = placesFound.filter((p) => !known.has(searchKey(p.name)));
        // Les arrêts dont le nom commence par la saisie d'abord : « Gare TER »
        // montre les gares avant les « Arrêt Gare TER … » voisins.
        const q = searchKey(text);
        const ranked = [...stopsFound].sort(
          (a, b) => Number(searchKey(b.name).startsWith(q)) - Number(searchKey(a.name).startsWith(q))
        );
        // Beaucoup d'arrêts trouvés (« Gare TER ») : on en montre plus.
        const stopCount = ranked.length > 4 ? 6 : 4;
        setResults([...ranked.slice(0, stopCount), ...local, ...others].slice(0, 12));
      });
    }, 450);
    return () => clearTimeout(debounceRef.current);
  }, [activeField, originText, destinationText]);

  // Champ vide. Destination : Domicile/Travail puis les grands lieux de Dakar
  // (on cherche où aller, pas un arrêt). Départ : les arrêts autour de soi.
  useEffect(() => {
    const text = activeField === 'origin' ? originText : destinationText;
    if (!activeField || text.trim()) {
      setSuggestions([]);
      return;
    }
    if (activeField === 'destination') {
      setSuggestions([...savedPlaceShortcuts(user), ...POPULAR_PLACES.filter((p) => p.name !== origin?.name)]);
      return;
    }
    const around = position ?? origin;
    if (!around) {
      setSuggestions([]);
      return;
    }
    // Réponse tardive : ne doit pas remplacer les lieux si l'on est passé au
    // champ destination entre-temps.
    let cancelled = false;
    getNearbyStops(around.latitude, around.longitude, 3000)
      .then((s) => !cancelled && setSuggestions(s.filter((x) => x.id !== origin?.id).slice(0, 8)))
      .catch(() => !cancelled && setSuggestions([]));
    return () => {
      cancelled = true;
    };
  }, [activeField, originText, destinationText, origin, position, user]);

  const useMyPosition = () => {
    if (locationStatus !== 'ready' && locationStatus !== 'locating') {
      // Autorisation manquante : on la demande (ou on ouvre les Réglages).
      requestLocation();
      if (locationStatus === 'denied' || locationStatus === 'services-off') {
        setOutcome('no-location');
      }
      return;
    }
    setOriginIsUser(true);
    setOriginText('Ma position');
    setOutcome('none');
  };

  // Par défaut, on part de là où se trouve l'utilisateur.
  const defaultedRef = useRef(false);
  useEffect(() => {
    if (defaultedRef.current || origin) return;
    if (locationStatus === 'ready' || locationStatus === 'locating') {
      defaultedRef.current = true;
      setOriginIsUser(true);
      setOriginText('Ma position');
    }
  }, [locationStatus, origin]);

  const selectStop = (stop: Stop) => {
    if (activeField === 'origin') {
      setOrigin(stop);
      setOriginText(stop.name);
      setOriginIsUser(false);
      setActiveField(destination ? null : 'destination');
    } else {
      setDestination(stop);
      setDestinationText(stop.name);
      setActiveField(null);
      Keyboard.dismiss();
    }
    setResults([]);
    setOutcome('none');
  };

  const swap = () => {
    // « Ma position » ne peut pas devenir une destination.
    if (originIsUser) {
      setOrigin(destination);
      setOriginText(destinationText);
      setDestination(null);
      setDestinationText('');
      setOriginIsUser(false);
    } else {
      setOrigin(destination);
      setDestination(origin);
      setOriginText(destinationText);
      setDestinationText(originText);
    }
    setOutcome('none');
  };

  const handleSearch = async () => {
    if (!destination) return;
    if (originIsUser && !position) {
      setOutcome('no-location');
      return;
    }
    if (!originIsUser && !origin) return;

    Keyboard.dismiss();
    setActiveField(null);
    setLoading(true);
    setOutcome('none');
    try {
      const result = await planJourney(
        originIsUser && position ? { position } : { stop: origin! },
        destination
      );
      if (result.status !== 'ok') {
        setOutcome(result.status);
        setOutcomeDetail(result.status === 'no-service' ? result.message : null);
        return;
      }
      // Le départ affiché et enregistré est la position de l'utilisateur
      // quand il part de là où il est.
      setPendingTrip({ origin: result.origin, destination, options: result.options });
      router.push('/(modals)/choose-trip');
    } catch {
      setOutcome('error');
    } finally {
      setLoading(false);
    }
  };

  const canSearch =
    !!destination &&
    (originIsUser ? !!position : !!origin && origin.id !== destination.id);
  const list = results.length > 0 ? results : suggestions;
  const listIsSuggestions = results.length === 0 && suggestions.length > 0;

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <ScreenHeader title="Itinéraire" action="close" />

      <View style={styles.top}>
        <View style={styles.form}>
          <View style={styles.rail}>
            <View style={styles.railDotOrigin} />
            <View style={styles.railLine} />
            <View style={styles.railDotDestination} />
          </View>

          <View style={styles.fields}>
            <Field
              styles={styles}
              colors={c}
              placeholder="Point de départ"
              value={originText}
              filled={originIsUser ? !!position : !!origin}
              onFocus={() => setActiveField('origin')}
              onChangeText={(t) => {
                setOriginText(t);
                setOriginIsUser(false);
                if (origin) setOrigin(null);
              }}
            />
            <View style={styles.fieldSeparator} />
            <Field
              styles={styles}
              colors={c}
              placeholder="Destination"
              value={destinationText}
              filled={!!destination}
              onFocus={() => setActiveField('destination')}
              onChangeText={(t) => {
                setDestinationText(t);
                if (destination) setDestination(null);
              }}
            />
          </View>

          <TouchableOpacity
            style={styles.swap}
            onPress={swap}
            accessibilityRole="button"
            accessibilityLabel="Inverser départ et destination"
          >
            <Ionicons name="swap-vertical" size={17} color={c.ink} />
          </TouchableOpacity>
        </View>

        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.myPosition}
            onPress={useMyPosition}
            disabled={locatingMe}
            accessibilityRole="button"
          >
            {locatingMe ? (
              <ActivityIndicator size="small" color={c.yonn} />
            ) : (
              <Ionicons name="locate" size={15} color={c.yonn} />
            )}
            <Text style={styles.myPositionText}>Ma position</Text>
          </TouchableOpacity>

          <View style={{ flex: 1 }}>
            <PrimaryButton
              label="Rechercher"
              onPress={handleSearch}
              disabled={!canSearch}
              loading={loading}
            />
          </View>
        </View>

        {outcome !== 'none' && (
          <View style={styles.outcome}>
            <Ionicons name="alert-circle-outline" size={18} color={c.danger} />
            <Text style={styles.outcomeText}>{(outcome === 'no-service' && outcomeDetail) || OUTCOME_MESSAGE[outcome]}</Text>
          </View>
        )}
      </View>

      <ScrollView
        style={styles.list}
        contentContainerStyle={styles.listContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {!!activeField && list.length > 0 && (
          <>
            <Text style={styles.listLabel}>
              {listIsSuggestions ? (activeField === 'destination' ? 'Lieux populaires à Dakar' : 'Arrêts proches') : 'Arrêts et lieux'}
            </Text>
            {list.map((stop) => (
              <TouchableOpacity
                key={stop.id}
                style={styles.stopRow}
                activeOpacity={0.7}
                onPress={() => selectStop(stop)}
              >
                <View
                  style={[
                    styles.stopIcon,
                    { backgroundColor: (stop.isPlace ? c.ink : stop.operator_colors?.[0] ?? c.yonn) + '22' },
                  ]}
                >
                  <Ionicons
                    name={stop.isPlace ? placeIcon(stop.category) : stop.lines?.includes('TER') ? 'train' : 'bus'}
                    size={16}
                    color={stop.isPlace ? c.ink : stop.operator_colors?.[0] ?? c.yonn}
                  />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.stopName} numberOfLines={1}>
                    {stop.name}
                  </Text>
                  {!!stop.subtitle && (
                    <Text style={styles.stopLines} numberOfLines={1}>
                      {stop.subtitle}
                    </Text>
                  )}
                  {!!stop.lines?.length && (
                    <Text style={styles.stopLines} numberOfLines={1}>
                      {stop.lines.join(' · ')}
                    </Text>
                  )}
                </View>
                {typeof stop.distance_meters === 'number' && (
                  <Text style={styles.stopDistance}>
                    {formatDistance(stop.distance_meters / 1000)}
                  </Text>
                )}
              </TouchableOpacity>
            ))}
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function Field({
  placeholder,
  value,
  filled,
  onFocus,
  onChangeText,
  styles,
  colors,
}: {
  placeholder: string;
  value: string;
  filled: boolean;
  onFocus: () => void;
  onChangeText: (t: string) => void;
  styles: ReturnType<typeof createStyles>;
  colors: Palette;
}) {
  return (
    <View style={styles.field}>
      <TextInput
        style={styles.fieldInput}
        placeholder={placeholder}
        placeholderTextColor={colors.inkFaint}
        value={value}
        onFocus={onFocus}
        onChangeText={onChangeText}
        autoCorrect={false}
        autoCapitalize="none"
        spellCheck={false}
        returnKeyType="search"
      />
      {filled && <Ionicons name="checkmark-circle" size={17} color={colors.yonn} />}
    </View>
  );
}

const createStyles = (c: Palette) =>
  StyleSheet.create({
    safe: { flex: 1, backgroundColor: c.canvas },

    top: { paddingHorizontal: Spacing.lg, gap: Spacing.md },
    form: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: c.surface,
      borderRadius: Radii.lg,
      borderWidth: 1,
      borderColor: c.line,
      paddingHorizontal: Spacing.sm,
    },
    rail: { width: 28, alignItems: 'center', paddingVertical: Spacing.md },
    railDotOrigin: {
      width: 11,
      height: 11,
      borderRadius: 6,
      borderWidth: 3,
      borderColor: c.yonn,
      backgroundColor: c.surface,
    },
    railLine: { width: 2, flex: 1, minHeight: 20, backgroundColor: c.line, marginVertical: 3 },
    railDotDestination: { width: 10, height: 10, borderRadius: 2, backgroundColor: c.ink },

    fields: { flex: 1 },
    field: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, height: 50 },
    fieldInput: { flex: 1, fontFamily: Fonts.bodyMedium, fontSize: 15, color: c.ink },
    fieldSeparator: { height: 1, backgroundColor: c.line },

    swap: {
      width: 36,
      height: 36,
      borderRadius: Radii.pill,
      backgroundColor: c.fill,
      alignItems: 'center',
      justifyContent: 'center',
    },

    actions: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
    myPosition: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      height: 52,
      paddingHorizontal: Spacing.md,
      borderRadius: Radii.md,
      borderWidth: 1,
      borderColor: c.line,
      backgroundColor: c.surface,
    },
    myPositionText: { fontFamily: Fonts.bodySemi, fontSize: 13, color: c.yonn },

    outcome: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: Spacing.sm,
      backgroundColor: c.dangerTint,
      borderRadius: Radii.md,
      padding: Spacing.md,
    },
    outcomeText: { flex: 1, fontFamily: Fonts.bodyMedium, fontSize: 13, color: c.danger },

    list: { flex: 1, marginTop: Spacing.md },
    listContent: { paddingHorizontal: Spacing.lg, paddingBottom: Spacing.lg },
    listLabel: {
      fontFamily: Fonts.bodySemi,
      fontSize: 11,
      letterSpacing: 0.6,
      textTransform: 'uppercase',
      color: c.inkFaint,
      marginBottom: Spacing.sm,
    },
    stopRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: Spacing.md,
      paddingVertical: Spacing.sm,
    },
    stopIcon: {
      width: 38,
      height: 38,
      borderRadius: Radii.md,
      alignItems: 'center',
      justifyContent: 'center',
    },
    stopName: { fontFamily: Fonts.bodySemi, fontSize: 15, color: c.ink },
    stopLines: { fontFamily: Fonts.body, fontSize: 12, color: c.inkFaint, marginTop: 2 },
    stopDistance: { fontFamily: Fonts.bodyMedium, fontSize: 12, color: c.inkFaint },
  });
