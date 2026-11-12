import { useEffect, useState } from 'react';
import { useRouter } from 'expo-router';
import { Modal, Pressable, ScrollView, Text, TextInput, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSQLiteContext } from 'expo-sqlite';
import { parseBackup } from '../backup';
import { importBackup, listTrips, type Trip } from '../data';
import { photoForPlaceText } from '../places';
import { dateLabel } from '../validation';
import { AppHeader } from '../components/AppHeader';
import { ThailandTourGallery } from '../components/ThailandTourGallery';
import { TravelPhoto } from '../components/TravelPhoto';
import { Button, Notice } from '../components/ui';
import { useTheme } from '../theme';
import { Brand } from '../components/Brand';

function localTodayIso() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

function departureBadge(trip: Trip, todayIso: string) {
  if (trip.end_date < todayIso) return 'Completed';
  const days = Math.round((Date.parse(trip.start_date + 'T12:00:00Z') - Date.parse(todayIso + 'T12:00:00Z')) / 86400000);
  if (days < 0) return 'In progress';
  if (days === 0) return 'Departing today';
  if (days === 1) return 'Tomorrow';
  return `In ${days} days`;
}

export default function Home() {
  const router = useRouter(), db = useSQLiteContext(), { colors: c, mode } = useTheme(), { width } = useWindowDimensions();
  const wide = width > 820;
  const [trips, setTrips] = useState<Trip[]>([]);
  const [tripTab, setTripTab] = useState<'upcoming' | 'past'>('upcoming');
  const [pasteOpen, setPasteOpen] = useState(false);
  const [pasteRaw, setPasteRaw] = useState('');
  const [pasteError, setPasteError] = useState('');
  const [pasteBusy, setPasteBusy] = useState(false);
  const [importNotice, setImportNotice] = useState('');

  useEffect(() => {
    let active = true;
    void listTrips(db).then(rows => { if (active) setTrips(rows); }).catch(() => {});
    return () => { active = false; };
  }, [db]);

  const todayIso = localTodayIso();
  const upcoming = trips.filter(t => t.end_date >= todayIso).sort((a, b) => a.start_date.localeCompare(b.start_date));
  const past = trips.filter(t => t.end_date < todayIso).sort((a, b) => b.end_date.localeCompare(a.end_date) || b.start_date.localeCompare(a.start_date));
  const visibleTrips = tripTab === 'upcoming' ? upcoming : past;

  async function handlePasteImport() {
    const trimmed = pasteRaw.trim();
    if (!trimmed || pasteBusy) return;
    setPasteBusy(true); setPasteError('');
    try {
      const backup = parseBackup(trimmed);
      if (!backup.trips.length) throw Error('This backup contains no trips to import.');
      const count = await importBackup(db, trimmed);
      const refreshed = await listTrips(db);
      setTrips(refreshed);
      setPasteRaw('');
      setPasteOpen(false);
      setImportNotice(`Imported ${count} ${count === 1 ? 'trip' : 'trips'}.`);
      if (count === 1 && refreshed.length) {
        const newest = refreshed.reduce((a, b) => (b.id > a.id ? b : a));
        router.push({ pathname: '/', params: { section: 'Overview', trip: String(newest.id) } });
      }
    } catch (error) {
      setPasteError(error instanceof Error ? error.message : 'Could not import that trip JSON.');
    } finally {
      setPasteBusy(false);
    }
  }

  return <SafeAreaView style={{ flex: 1, backgroundColor: c.bg }}><AppHeader /><ScrollView role="main" contentContainerStyle={{ width: '100%', maxWidth: 1160, padding: wide ? 36 : 22, alignSelf: 'center', paddingBottom: 50 }}>
    <View style={{ flexDirection: wide ? 'row' : 'column', alignItems: 'center', gap: 40, paddingVertical: wide ? 58 : 26 }}>
      <View style={{ flex: 1, gap: 22, width: '100%' }}><Text style={{ color: c.primary, fontSize: 13, fontWeight: '700', letterSpacing: 2 }}>THE WORLD, YOUR WAY.</Text><Text accessibilityRole="header" style={{ fontSize: wide ? 65 : 43, lineHeight: wide ? 74 : 51, fontWeight: '800', color: c.text, letterSpacing: -2 }}>Travel more.{'\n'}Stress less.{'\n'}<Text style={{ color: c.primary }}>Stay on budget.</Text></Text><Text style={{ color: c.muted, fontSize: 18, lineHeight: 28, maxWidth: 470 }}>A little structure. A clearer budget. Build a trip that feels right for you, with every day in one place.</Text><View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}><Button label="Plan My Trip  →" onPress={() => router.push('/create-trip')} /><Button label="AI Concierge & Book Call" secondary onPress={() => router.push('/concierge')} /><Button label="Explore Destinations" secondary onPress={() => router.push('/explore')} /></View><Text style={{ color: c.muted, fontSize: 13 }}>Start without an account. Save your plans on this device.</Text></View>
      <View accessibilityRole="image" accessibilityLabel="Illustrated sample trip plan: three days for two travelers. This is an example, not live prices." style={{ flex: 1, width: '100%', backgroundColor: c.soft, borderRadius: 30, padding: wide ? 30 : 22, minHeight: 410 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 28 }}><Text style={{ color: c.primary, fontWeight: '700', fontSize: 12, letterSpacing: 2 }}>YOUR NEXT CHAPTER</Text><Text style={{ color: c.primary, fontSize: 24 }}>↗</Text></View>
        <View style={{ backgroundColor: c.card, borderRadius: 20, padding: 24, gap: 14, transform: [{ rotate: '-2deg' }] }}><Text style={{ color: c.muted, fontSize: 12, letterSpacing: 1 }}>SAMPLE TRIP · YOUR NUMBERS, YOUR PLAN</Text><Text style={{ color: c.text, fontSize: 27, fontWeight: '700' }}>A long weekend away</Text><Text style={{ color: c.muted, fontSize: 14 }}>3 days · 2 travelers · a slower pace</Text><View style={{ height: 1, backgroundColor: c.border }} />{[['01', 'Arrive & settle in', 'Leave a little room to explore.'], ['02', 'Find your kind of adventure', 'Choose what matters to you.'], ['03', 'One more coffee. Then home.', 'Keep the last day simple.']].map(([n, title, detail]) => <View key={n} style={{ flexDirection: 'row', gap: 14, alignItems: 'center' }}><View style={{ backgroundColor: c.soft, borderRadius: 20, width: 40, height: 40, justifyContent: 'center', alignItems: 'center' }}><Text style={{ color: c.primary, fontWeight: '700' }}>{n}</Text></View><View style={{ flex: 1 }}><Text style={{ color: c.text, fontSize: 14, fontWeight: '600' }}>{title}</Text><Text style={{ color: c.muted, fontSize: 12, marginTop: 4 }}>{detail}</Text></View></View>)}</View>
        <View style={{ backgroundColor: c.primary, borderRadius: 14, padding: 18, marginTop: 20 }}><Text style={{ color: c.onPrimary, fontWeight: '700', fontSize: 16 }}>Know the cost before you go.</Text><Text style={{ color: c.onPrimary, fontSize: 13, marginTop: 6 }}>Clear estimates. Visible unknowns. No invented quotes.</Text></View>
      </View>
    </View>
    <View style={{ marginVertical: 14, gap: 16 }}>
      <View style={{ flexDirection: wide ? 'row' : 'column', justifyContent: 'space-between', alignItems: wide ? 'center' : 'flex-start', gap: 12 }}>
        <View style={{ gap: 4 }}>
          <Text accessibilityRole="header" aria-level={2} style={{ color: c.text, fontSize: 28, fontWeight: '700' }}>Your trips</Text>
          <Text style={{ color: c.muted, fontSize: 14 }}>Open an itinerary or paste a trip JSON backup with zero login.</Text>
        </View>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
          {(['upcoming', 'past'] as const).map(key => {
            const active = tripTab === key;
            const count = key === 'upcoming' ? upcoming.length : past.length;
            const label = `${key === 'upcoming' ? 'Upcoming' : 'Past'} (${count})`;
            return <Pressable key={key} accessibilityRole="button" accessibilityState={{ selected: active }} onPress={() => setTripTab(key)} style={{ minHeight: 44, justifyContent: 'center', paddingHorizontal: 14, paddingVertical: 10, borderRadius: 24, borderWidth: 1, borderColor: active ? c.primary : c.border, backgroundColor: active ? c.soft : c.card }}>
              <Text style={{ color: active ? c.primary : c.text, fontSize: 14, fontWeight: active ? '700' : '400' }}>{label}</Text>
            </Pressable>;
          })}
          <Button label="Paste & Go" secondary small onPress={() => { setPasteError(''); setPasteOpen(true); }} />
        </View>
      </View>
      {!!importNotice && <Notice text={importNotice} />}
      {visibleTrips.length ? (
        <View style={{ flexDirection: wide ? 'row' : 'column', flexWrap: 'wrap', gap: 16 }}>
          {visibleTrips.map(trip => {
            const photoId = photoForPlaceText(trip.destination)?.photo ?? photoForPlaceText(trip.title)?.photo ?? 'gallery-skyline-dusk';
            const badge = departureBadge(trip, todayIso);
            return <Pressable key={trip.id} accessibilityRole="button" accessibilityLabel={`${trip.title}, ${trip.destination}, ${badge}`} onPress={() => router.push({ pathname: '/', params: { section: 'Overview', trip: String(trip.id) } })} style={({ pressed }) => ({ flexBasis: wide ? 340 : undefined, flexGrow: 1, maxWidth: wide ? 560 : undefined, backgroundColor: c.card, borderRadius: 20, borderWidth: 1, borderColor: c.border, overflow: 'hidden', opacity: pressed ? .88 : 1 })}>
              <TravelPhoto id={photoId} height={170} />
              <View style={{ padding: 18, gap: 6 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <Text style={{ color: c.primary, fontSize: 11, fontWeight: '700', letterSpacing: 1.4, flex: 1 }}>{trip.destination.toUpperCase()}</Text>
                  <View style={{ backgroundColor: c.soft, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 }}>
                    <Text style={{ color: c.primary, fontSize: 12, fontWeight: '700' }}>{badge}</Text>
                  </View>
                </View>
                <Text style={{ color: c.text, fontSize: 20, fontWeight: '700' }}>{trip.title}</Text>
                <Text style={{ color: c.muted, fontSize: 13 }}>{dateLabel(trip.start_date)} – {dateLabel(trip.end_date)}</Text>
              </View>
            </Pressable>;
          })}
        </View>
      ) : (
        <View style={{ backgroundColor: c.card, borderRadius: 16, borderWidth: 1, borderColor: c.border, padding: 22, gap: 12 }}>
          <Text style={{ color: c.text, fontSize: 16, fontWeight: '600' }}>{tripTab === 'upcoming' ? 'No upcoming trips yet' : 'No past trips yet'}</Text>
          <Text style={{ color: c.muted, fontSize: 14, lineHeight: 21 }}>{tripTab === 'upcoming' ? 'Start a new plan on this device or paste a trip JSON backup to open it right away.' : 'Completed trips appear here automatically after their end date.'}</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
            <Button label="Plan My Trip  →" small onPress={() => router.push('/create-trip')} />
            <Button label="Paste & Go" secondary small onPress={() => { setPasteError(''); setPasteOpen(true); }} />
          </View>
        </View>
      )}
    </View>
    <View style={{ backgroundColor: c.sand, borderRadius: 20, padding: 24, marginVertical: 20, gap: 9 }}><Text accessibilityRole="header" aria-level={2} style={{ color: c.text, fontSize: 24, fontWeight: '700' }}>“Can I actually afford this trip?”</Text><Text style={{ color: c.muted, fontSize: 16, lineHeight: 25 }}>Start with transport, stays, food, and the things you want to do. See what is known, what is still missing, and where a small change could help.</Text></View>
    <Text accessibilityRole="header" aria-level={2} style={{ color: c.text, fontSize: 30, fontWeight: '700', marginTop: 30, marginBottom: 22 }}>From someday to a plan.</Text><View style={{ flexDirection: wide ? 'row' : 'column', gap: 28 }}>{[['01', 'Make it yours', 'Choose your destination, dates, people, and budget. Skip the extras until you need them.'], ['02', 'Put the pieces together', 'Shape each day and add your own cost estimates. Every number keeps its source.'], ['03', 'Take it with you', 'Save your trip, review your next stop, and keep your spending in view.']].map(([n, title, body]) => <View key={n} style={{ flex: 1, gap: 12 }}><Text style={{ color: c.primary, fontSize: 18, fontWeight: '700' }}>{n} /</Text><Text style={{ color: c.text, fontSize: 21, fontWeight: '700' }}>{title}</Text><Text style={{ color: c.muted, fontSize: 15, lineHeight: 24 }}>{body}</Text></View>)}</View>
    <View style={{ backgroundColor: c.card, borderWidth: 1, borderColor: c.border, borderRadius: 20, padding: 24, marginTop: 36, gap: 14 }}>
      <Text style={{ color: c.primary, fontSize: 12, fontWeight: '700', letterSpacing: 1.8 }}>TRAVEL, CONDUCTED AROUND YOU</Text>
      <Text accessibilityRole="header" aria-level={2} style={{ color: c.text, fontSize: 26, fontWeight: '700' }}>Four ways to plan with clarity.</Text>
      <Text style={{ color: c.muted, fontSize: 15, lineHeight: 23 }}>Inspired by Travel Like Andy’s advisory craft—built as a self-paced companion on your device.</Text>
      <View style={{ flexDirection: wide ? 'row' : 'column', gap: 16 }}>
        {[
          ['Anticipate', 'See known costs, missing categories, and schedule overlaps before departure.'],
          ['Advocate', 'Keep your total party target, traveler share, and accessibility notes front and center.'],
          ['Curate', 'Shape each day around your pace—from destination ideas to your own stops.'],
          ['Accompany', 'Check off stops, view what is next, and log foreign-currency expenses offline or on the go.'],
        ].map(([title, detail]) => (
          <View key={title} style={{ flex: 1, backgroundColor: c.soft, borderRadius: 14, padding: 16, gap: 6 }}>
            <Text style={{ color: c.primary, fontSize: 16, fontWeight: '700' }}>{title}</Text>
            <Text style={{ color: c.text, fontSize: 13, lineHeight: 20 }}>{detail}</Text>
          </View>
        ))}
      </View>
    </View>
    <ThailandTourGallery />
    <View style={{ marginTop: 50, borderTopWidth: 1, borderColor: c.border, paddingTop: 24, gap: 10 }}><Brand size={48} wordmark variant={mode === 'dark' ? 'dark' : 'light'} /><Text style={{ color: c.text, fontWeight: '700' }}>The world, your way.</Text><Text style={{ color: c.muted, fontSize: 13, lineHeight: 21 }}>A travel companion by Travel Like Andy, founded by international travel expert Andy. AndyGo is a proposed name, pending clearance.</Text><Text style={{ color: c.muted, fontSize: 13, lineHeight: 21 }}>Planning prototype. No booking or payment collection. AI planning and live travel prices are not connected. AI-generated plans, when available, are not personally reviewed by Andy unless explicitly labeled. Keep sensitive documents out of your plans.</Text></View>
  </ScrollView>
  <Modal visible={pasteOpen} transparent animationType="fade" onRequestClose={() => { if (!pasteBusy) setPasteOpen(false); }}>
    <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.65)', justifyContent: 'center', padding: 22 }}>
      <View style={{ backgroundColor: c.card, borderRadius: 20, borderWidth: 1, borderColor: c.border, padding: 22, maxWidth: 520, width: '100%', alignSelf: 'center', gap: 12 }}>
        <Text accessibilityRole="header" aria-level={2} style={{ color: c.text, fontSize: 22, fontWeight: '700' }}>Paste & Go</Text>
        <Text style={{ color: c.muted, fontSize: 14, lineHeight: 20 }}>Paste a Travel Like Andy trip JSON backup to import it onto this device—no login required.</Text>
        <TextInput
          multiline
          numberOfLines={6}
          value={pasteRaw}
          onChangeText={value => { setPasteRaw(value); if (pasteError) setPasteError(''); }}
          placeholder='{"format":"travel-like-andy","version":3,"trips":[...]}'
          placeholderTextColor={c.muted}
          accessibilityLabel="Trip JSON backup"
          autoCapitalize="none"
          autoCorrect={false}
          style={{ minHeight: 140, maxHeight: 240, padding: 12, borderWidth: 1, borderColor: pasteError ? c.danger : c.border, borderRadius: 12, color: c.text, backgroundColor: c.bg, fontSize: 13, textAlignVertical: 'top' }}
        />
        {!!pasteError && <Notice text={pasteError} error />}
        <View style={{ flexDirection: 'row', justifyContent: 'flex-end', flexWrap: 'wrap', gap: 10 }}>
          <Button label="Cancel" secondary small disabled={pasteBusy} onPress={() => setPasteOpen(false)} />
          <Button label={pasteBusy ? 'Importing...' : 'Import & Open'} small disabled={pasteBusy || !pasteRaw.trim()} onPress={() => { void handlePasteImport(); }} />
        </View>
      </View>
    </View>
  </Modal>
  </SafeAreaView>;
}
