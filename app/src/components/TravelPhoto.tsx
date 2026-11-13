import { useState } from 'react';
import { Image, Text, View } from 'react-native';
import { travelPhotos } from '../content/travelPhotos.generated';
import { useTheme } from '../theme';

export function TravelPhoto({ id, height = 200, contain = false, fit }: { id: string; height?: number; contain?: boolean; fit?: 'cover' | 'contain' }) {
  const { colors: c } = useTheme();
  const [failedId, setFailedId] = useState<string | null>(null);
  const photo = travelPhotos.find(photo => photo.id === id);
  if (!photo || failedId === id) return <View style={{ height, backgroundColor: c.soft, alignItems: 'center', justifyContent: 'center', padding: 20 }}><Text style={{ color: c.muted }}>{photo?.title ?? 'Travel inspiration'} · photo unavailable</Text></View>;
  const resizeMode = fit ?? (contain || photo.height > photo.width ? 'contain' : 'cover');
  return <Image source={photo.image} accessibilityLabel={photo.alt} accessible resizeMode={resizeMode} onError={() => setFailedId(id)} style={{ height, width: '100%', backgroundColor: c.soft }} />;
}
