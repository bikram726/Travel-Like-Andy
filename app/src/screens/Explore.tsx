import { useState } from 'react';
import { ScrollView, Text, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { AppHeader } from '../components/AppHeader';
import { PrivateExperiences } from '../components/PrivateExperiences';
import { ThailandTourGallery } from '../components/ThailandTourGallery';
import { TravelPhoto } from '../components/TravelPhoto';
import { Button, Choices, Input } from '../components/ui';
import { travelPhotos } from '../content/travelPhotos.generated';
import { destinationStarters } from '../international';
import { placeIdeas } from '../places';
import { useTheme } from '../theme';

const TRACKS = [
  ['BESPOKE', 'Private Journeys', 'One-on-one itineraries with access to people, places, and rooms that are not listed.'],
  ['GROUPS', 'Friends · Weddings · Corporate', 'Shared adventures curated for 8–14 travelers around your people.'],
  ['COLLECTIONS', 'Hosted Departures', 'Small-group journeys personally led or endorsed by Andy, in interest-list mode.'],
] as const;

const internationalTextIdeas = destinationStarters.filter(
  starter => starter.scope === 'International' && ['kyoto-tokyo-jp', 'lisbon-pt', 'florence-it', 'london-uk', 'vancouver-banff-ca'].includes(starter.id),
);
const domesticIdeas = destinationStarters.filter(starter => starter.scope === 'Domestic (US)');

export default function Explore() {
  const { colors: c } = useTheme(), router = useRouter(), { width } = useWindowDimensions();
  const [query, setQuery] = useState(''), [filter, setFilter] = useState('All'), [collection, setCollection] = useState('Places to plan'), [shown, setShown] = useState(12);
  const term = query.trim().toLowerCase();
  const places = placeIdeas.filter(place => (filter === 'All' || place.category === filter) && `${place.title} ${place.destination} ${place.country}`.toLowerCase().includes(term));
  const photos = travelPhotos.filter(photo => `${photo.title} ${photo.location}`.toLowerCase().includes(term));
  const domestic = domesticIdeas.filter(idea => `${idea.city} ${idea.regionOrCountry} ${idea.text}`.toLowerCase().includes(term));
  const internationalStarters = internationalTextIdeas.filter(idea => `${idea.city} ${idea.regionOrCountry} ${idea.text} ${idea.localCurrency}`.toLowerCase().includes(term));
  const body = { color: c.muted, fontSize: 15, lineHeight: 24 };
  function plan(destination: string) { router.push({ pathname: '/create-trip', params: { destination } }); }
  return <SafeAreaView style={{ flex: 1, backgroundColor: c.bg }}><AppHeader />
    <ScrollView role="main" contentContainerStyle={{ padding: width < 480 ? 20 : 32, width: '100%', maxWidth: 1120, alignSelf: 'center', paddingBottom: 60 }}>
      <View style={{ gap: 16, paddingVertical: 24 }}>
        <Text style={{ color: c.primary, letterSpacing: 2, fontSize: 12, fontWeight: '700' }}>CURATED PERSONALLY. · ANDY EISENMANN · FORA TRAVEL PARTNER</Text>
        <Text accessibilityRole="header" aria-level={1} style={{ color: c.text, fontSize: width < 480 ? 38 : 52, fontWeight: '800', letterSpacing: -1 }}>Travel, conducted{'\n'}around you.</Text>
        <Text style={[body, { maxWidth: 740, fontSize: 17, lineHeight: 27 }]}>Former classical conductor and Certified Fora Travel Partner Andy Eisenmann—who sang opera for the King of Thailand and hiked the Himalayas—designs journeys from places he has lived first.</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 14 }}>
          {TRACKS.map(([eyebrow, title, detail]) => (
            <View key={eyebrow} style={{ flexBasis: 240, flexGrow: 1, flexShrink: 1, backgroundColor: c.card, borderWidth: 1, borderColor: c.border, borderRadius: 16, padding: 18, gap: 6 }}>
              <Text style={{ color: c.primary, fontSize: 11, fontWeight: '700', letterSpacing: 1.5 }}>{eyebrow}</Text>
              <Text accessibilityRole="header" aria-level={2} style={{ color: c.text, fontSize: 19, fontWeight: '700' }}>{title}</Text>
              <Text style={body}>{detail}</Text>
            </View>
          ))}
        </View>
        <View style={{ backgroundColor: c.soft, padding: 20, borderRadius: 16, gap: 7 }}>
          <Text style={{ color: c.text, fontWeight: '700', fontSize: 17 }}>Like a place? Check the whole trip.</Text>
          <Text style={body}>Create a trip with your dates and total target. In Itinerary, add a matching photo idea; its cost stays unknown until you check it. In Budget, enter estimates and record what you actually spend.</Text>
        </View>
      </View>
      <Input label="Search places and photos" value={query} onChangeText={value => { setQuery(value); setShown(12); }} maxLength={120} placeholder="Try Nepal, Sydney, Japan, Lisbon or sunset" />
      <Choices label="Explore collection" values={['Places to plan', 'All photos']} value={collection} onChange={setCollection} />
      <ThailandTourGallery />
      <PrivateExperiences />
      {collection === 'Places to plan' ? <>
        <Choices label="Your kind of place" values={['All', 'Culture', 'Outdoors', 'Stays']} value={filter} onChange={setFilter} />
        <Text accessibilityRole="header" aria-level={2} style={{ color: c.text, fontSize: 28, fontWeight: '700', marginBottom: 10 }}>Places from the photo collection</Text>
        <Text style={[body, { marginBottom: 24 }]}>Photo inspiration, not pre-priced packages or personally reviewed Andy itineraries. Some photos show premium stays. Your departure point, dates and choices determine affordability.</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 20 }}>
          {places.map(place => <View key={place.id} style={{ flexBasis: 320, flexGrow: 1, flexShrink: 1, borderRadius: 20, overflow: 'hidden', borderWidth: 1, borderColor: c.border, backgroundColor: c.card }}>
            <TravelPhoto id={place.photo} height={220} />
            <View style={{ padding: 22, gap: 12 }}>
              <Text style={{ color: c.primary, fontWeight: '700', fontSize: 12, letterSpacing: 1 }}>{place.country.toUpperCase()} · {place.category.toUpperCase()}</Text>
              <Text accessibilityRole="header" aria-level={3} style={{ color: c.text, fontWeight: '700', fontSize: 25 }}>{place.title}</Text>
              <Text style={body}>{place.description}</Text>
              <View style={{ backgroundColor: c.soft, padding: 14, borderRadius: 12, gap: 6 }}><Text style={{ color: c.text, fontWeight: '600' }}>Budget check · price unknown</Text><Text style={body}>{place.budgetNote}</Text></View>
              <Button label={'Plan a trip to ' + place.destination} onPress={() => plan(place.destination)} />
            </View>
          </View>)}
        </View>
        {!places.length && <Text style={body}>No matching photo places. Browse the text starters below, All photos, or plan any destination.</Text>}
        {filter === 'All' && <>
          {internationalStarters.length > 0 && <View style={{ marginTop: 40, gap: 16 }}>
            <Text accessibilityRole="header" aria-level={2} style={{ color: c.text, fontSize: 28, fontWeight: '700' }}>International planning starters</Text>
            <Text style={body}>Text planning starters with local currency, time-zone, and practical check reminders. No supplied project photographs or live supplier quotes are attached.</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 18 }}>
              {internationalStarters.map(idea => <View key={idea.id} style={{ padding: 22, borderWidth: 1, borderColor: c.border, borderRadius: 18, backgroundColor: c.card, flexBasis: 280, flexGrow: 1, flexShrink: 1, gap: 10 }}>
                <Text style={{ color: c.primary, fontSize: 12, fontWeight: '700', letterSpacing: 1 }}>{idea.regionOrCountry.toUpperCase()} · {idea.localCurrency} · {idea.timeZone}</Text>
                <Text accessibilityRole="header" aria-level={3} style={{ color: c.text, fontSize: 23, fontWeight: '700' }}>{idea.city}</Text>
                <Text style={body}>{idea.text}</Text>
                <Text style={{ color: c.muted, fontSize: 13, lineHeight: 20 }}>{idea.practicalCheck}</Text>
                <Button label={'Plan a trip to ' + idea.city} secondary onPress={() => plan(idea.city)} />
              </View>)}
            </View>
          </View>}
          {domestic.length > 0 && <View style={{ marginTop: 40, gap: 16 }}><Text accessibilityRole="header" aria-level={2} style={{ color: c.text, fontSize: 28, fontWeight: '700' }}>Closer to home: US starting points</Text><Text style={body}>The project has no confirmed photographs for these cities, so we keep them as text ideas.</Text><View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 18 }}>{domestic.map(idea => <View key={idea.id} style={{ padding: 22, borderWidth: 1, borderColor: c.border, borderRadius: 18, backgroundColor: c.card, flexBasis: 240, flexGrow: 1, flexShrink: 1, gap: 12 }}><Text style={{ color: c.muted, fontSize: 13 }}>{idea.regionOrCountry}</Text><Text accessibilityRole="header" aria-level={3} style={{ color: c.text, fontSize: 23, fontWeight: '700' }}>{idea.city}</Text><Text style={body}>{idea.text}</Text><Button label={'Plan a trip to ' + idea.city} secondary onPress={() => plan(idea.city)} /></View>)}</View></View>}
        </>}
      </> : <>
        <Text accessibilityRole="header" aria-level={2} style={{ color: c.text, fontSize: 28, fontWeight: '700', marginBottom: 12 }}>The travel photo journal</Text>
        <Text style={[body, { marginBottom: 24 }]}>{travelPhotos.length} distinct photos from the project: places, stays, experiences and moments from Andy’s travels. Repeated copies appear once. Photos without a confirmed location remain inspiration; no destination, price or endorsement is inferred.</Text>
        <Text accessibilityLiveRegion="polite" style={[body, { marginBottom: 16 }]}>{photos.length} matching photos · showing {Math.min(shown, photos.length)}</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 20 }}>{photos.slice(0, shown).map(photo => {
          const place = placeIdeas.find(place => place.photo === photo.id);
          return <View key={photo.id} style={{ flexBasis: 280, flexGrow: 1, flexShrink: 1, borderWidth: 1, borderColor: c.border, backgroundColor: c.card, borderRadius: 18, overflow: 'hidden' }}><TravelPhoto id={photo.id} height={230} contain /><View style={{ padding: 20, gap: 10 }}><Text style={{ color: c.muted, fontSize: 13 }}>{photo.location}</Text><Text accessibilityRole="header" aria-level={3} style={{ color: c.text, fontSize: 21, fontWeight: '700' }}>{photo.title}</Text>{place ? <Button label={'Plan a trip to ' + place.destination} secondary onPress={() => plan(place.destination)} /> : <Text style={body}>Travel inspiration · no priced itinerary attached.</Text>}</View></View>;
        })}</View>
        {shown < photos.length && <View style={{ marginTop: 24 }}><Button label={`Show all ${photos.length} matching photos`} secondary onPress={() => setShown(photos.length)} /></View>}
      </>}
      <View style={{ marginTop: 32, gap: 14 }}><Button label="Plan another destination" secondary onPress={() => router.push('/create-trip')} /><Text style={body}>Photos are supplied project assets. Availability, access, opening hours and prices must be checked before travel. Partner logos are not used as destination photos.</Text></View>
    </ScrollView>
  </SafeAreaView>;
}
