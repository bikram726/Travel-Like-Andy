import { Pressable, Text, View, useWindowDimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { TravelPhoto } from './TravelPhoto';
import { useTheme } from '../theme';

const EXPERIENCES = [
  {
    id: 'anywhere',
    photo: 'about-sydney-opera-house',
    eyebrow: 'ANYWHERE IN THE WORLD',
    title: 'Custom Global Journeys',
    detail: 'From Sydney and Kyoto to the Himalayas, India, Europe, and Latin America — tailored routes built around your dates.',
    action: 'Plan Anywhere →',
    route: '/create-trip' as const,
  },
  {
    id: 'private-plane',
    photo: 'photo-private-jet',
    eyebrow: 'PRIVATE AVIATION',
    title: 'Private Plane & Charter Access',
    detail: 'Direct point-to-point charters, island hops, and seamless FBO transfers arranged through vetted aviation partners.',
    action: 'Inquire with Andy →',
    route: '/concierge' as const,
  },
  {
    id: 'private-cruise',
    photo: 'photo-yacht',
    eyebrow: 'YACHTS & OCEAN VOYAGES',
    title: 'Private Yachts & Small-Ship Cruises',
    detail: 'Andaman Sea longtails, Mediterranean charters, and expedition ocean sailings matched to your party size.',
    action: 'Explore Voyages →',
    route: '/concierge' as const,
  },
  {
    id: 'private-dinner',
    photo: 'bespoke-cabo-palm-table-dinner',
    eyebrow: 'CULINARY & HOSPITALITY',
    title: 'Private Dinners & Chef Tables',
    detail: 'Candlelit coastal tables, private sommelier tastings, and trusted local kitchens that never appear on standard lists.',
    action: 'Curate Dining →',
    route: '/concierge' as const,
  },
  {
    id: 'ocean-cruise',
    photo: 'photo-crystal-cruise',
    eyebrow: 'EXPEDITION CRUISES',
    title: 'Global Ocean & River Sailings',
    detail: 'All-suite ocean liners and river vessels with Fora partner perks, onboard credits, and private shore excursions.',
    action: 'Request Sailing Info →',
    route: '/concierge' as const,
  },
  {
    id: 'private-sanctuary',
    photo: 'thailand-koh-yao-yai-infinity-pool',
    eyebrow: 'SANCTUARIES & VILLAS',
    title: 'Private Villas & Island Retreats',
    detail: 'Hand-picked coastal suites and mountain sanctuaries with complimentary breakfast and room upgrades where offered.',
    action: 'Browse Destinations →',
    route: '/explore' as const,
  },
] as const;

/** Shared worldwide & private-access showcase reusing bundled TravelPhoto assets. */
export function PrivateExperiences() {
  const { colors: c } = useTheme();
  const router = useRouter();
  const { width } = useWindowDimensions();
  const wide = width > 820;

  return (
    <View style={{ marginVertical: 28, gap: 16 }}>
      <View style={{ gap: 6 }}>
        <Text style={{ color: c.primary, fontSize: 12, fontWeight: '700', letterSpacing: 1.8 }}>
          WORLDWIDE · PRIVATE ACCESS
        </Text>
        <Text accessibilityRole="header" aria-level={2} style={{ color: c.text, fontSize: wide ? 30 : 25, fontWeight: '700' }}>
          Go anywhere in the world — your way.
        </Text>
        <Text style={{ color: c.muted, fontSize: 15, lineHeight: 23, maxWidth: 720 }}>
          Private planes, ocean &amp; yacht cruises, chef-hosted private dinners, and custom routes across every continent — planned privately or with Andy.
        </Text>
      </View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 18 }}>
        {EXPERIENCES.map(item => (
          <Pressable
            key={item.id}
            accessibilityRole="button"
            accessibilityLabel={`${item.title}: ${item.action}`}
            onPress={() => router.push(item.route)}
            style={({ pressed }) => ({
              flexBasis: wide ? 330 : 280,
              flexGrow: 1,
              flexShrink: 1,
              borderRadius: 22,
              overflow: 'hidden',
              backgroundColor: c.card,
              borderWidth: 1,
              borderColor: c.border,
              shadowColor: '#000',
              shadowOpacity: 0.14,
              shadowRadius: 14,
              shadowOffset: { width: 0, height: 6 },
              elevation: 3,
              opacity: pressed ? 0.9 : 1,
            })}
          >
            <TravelPhoto id={item.photo} height={210} fit="cover" />
            <View style={{ padding: 20, gap: 8, flex: 1, justifyContent: 'space-between' }}>
              <View style={{ gap: 6 }}>
                <Text style={{ color: c.primary, fontSize: 11, fontWeight: '700', letterSpacing: 1.4 }}>{item.eyebrow}</Text>
                <Text accessibilityRole="header" aria-level={3} style={{ color: c.text, fontSize: 20, fontWeight: '700' }}>{item.title}</Text>
                <Text style={{ color: c.muted, fontSize: 14, lineHeight: 21 }}>{item.detail}</Text>
              </View>
              <Text style={{ color: c.primary, fontSize: 13, fontWeight: '700', marginTop: 6 }}>{item.action}</Text>
            </View>
          </Pressable>
        ))}
      </View>
    </View>
  );
}
