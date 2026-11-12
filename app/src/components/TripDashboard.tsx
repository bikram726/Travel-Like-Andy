import { Text, View } from 'react-native';
import type { Trip } from '../data';
import { tripStatusSummary } from '../itinerary';
import { useTheme } from '../theme';
import { Button } from './ui';
import { dateLabel } from '../validation';

export function TripDashboard({
  trips,
  onSelect,
  onCreate,
  onEdit,
  onDelete,
}: {
  trips: Trip[];
  onSelect: (id: number) => void;
  onCreate: () => void;
  onEdit?: (trip: Trip) => void;
  onDelete?: (trip: Trip) => void;
}) {
  const { colors: c } = useTheme();
  return (
    <View style={{ gap: 22, marginVertical: 24 }}>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 16, alignItems: 'center' }}>
        <Text accessibilityRole="header" aria-level={2} style={{ color: c.text, fontSize: 28, fontWeight: '700' }}>
          {trips.length ? 'Saved trips' : 'A good trip starts with an idea.'}
        </Text>
        <Button label="+ Plan a new trip" onPress={onCreate} />
      </View>
      {!trips.length && (
        <Text style={{ color: c.muted, fontSize: 16, lineHeight: 26 }}>
          Pick a destination and a budget. Start small, fill in the details as you go, and keep your plans saved on this device.
        </Text>
      )}
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 20 }}>
        {trips.map(trip => {
          const status = tripStatusSummary(trip);
          const cash = new Intl.NumberFormat('en-US', { style: 'currency', currency: trip.currency }).format(trip.budget_cents / 100);
          return (
            <View
              key={trip.id}
              style={{
                flexBasis: 320,
                flexGrow: 1,
                flexShrink: 1,
                padding: 24,
                borderWidth: 1,
                borderColor: c.border,
                backgroundColor: c.card,
                borderRadius: 18,
                gap: 12,
              }}
            >
              <Text style={{ color: c.primary, fontSize: 12, fontWeight: '700', letterSpacing: 1 }}>
                {status.badge.toUpperCase()} · SAVED ON THIS DEVICE
              </Text>
              <Text accessibilityRole="header" aria-level={3} style={{ color: c.text, fontSize: 28, fontWeight: '700' }}>
                {trip.destination}
              </Text>
              <Text style={{ color: c.muted, fontSize: 16 }}>{trip.title}</Text>
              <Text style={{ color: c.muted, fontSize: 14 }}>
                {dateLabel(trip.start_date)} – {dateLabel(trip.end_date)} · {status.days} {status.days === 1 ? 'day' : 'days'}
              </Text>
              <Text style={{ color: c.text, fontSize: 18, fontWeight: '600' }}>
                {trip.budget_cents > 0 ? `${cash} target` : `${trip.currency} target not set`}
              </Text>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 4 }}>
                <Button label={'Resume ' + trip.title} onPress={() => onSelect(trip.id)} />
                {onEdit && <Button label={'Edit ' + trip.title} secondary small onPress={() => onEdit(trip)} />}
                {onDelete && <Button label={'Delete ' + trip.title} secondary small onPress={() => onDelete(trip)} />}
              </View>
            </View>
          );
        })}
      </View>
      <View
        style={{
          padding: 20,
          borderWidth: 1,
          borderColor: c.border,
          backgroundColor: c.card,
          borderRadius: 16,
          gap: 8,
        }}
      >
        <Text style={{ color: c.primary, fontSize: 12, fontWeight: '700', letterSpacing: 1 }}>
          DOCUMENTS & PERKS · CONFIRMATION VAULT
        </Text>
        <Text style={{ color: c.text, fontSize: 16, fontWeight: '700' }}>
          Fora Partner Perks & Local Confirmation Notes
        </Text>
        <Text style={{ color: c.muted, fontSize: 14, lineHeight: 20 }}>
          Open any trip&apos;s Documents & Perks tab to review saved confirmation notes and property locations alongside partner perks (daily breakfast, property credit, room upgrade, early check-in/late check-out upon availability).
        </Text>
        <Text style={{ color: c.muted, fontSize: 12, lineHeight: 18 }}>
          Travel Like Andy LLC · CST 2174880-50. No-contract notice: planning vault only — no bookings, payments, or travel contracts are executed in this app.
        </Text>
      </View>
    </View>
  );
}
