import { songsList } from '@/assets/Songs';
import PlaybackService from '@/trackPlayerServices';
import { Stack } from 'expo-router';
import { useEffect } from 'react';
import TrackPlayer, { Capability } from 'react-native-track-player';

try {
  TrackPlayer.registerPlaybackService(() => PlaybackService);
} catch (e) {
  console.warn("Track Player native module is not available. Using a development build is required for playback.");
}
console.log('Player registered successfully')
export default function RootLayout() {
  useEffect(() => {

    async function setupPlayer() {
      try {
        await TrackPlayer.setupPlayer();
        await TrackPlayer.updateOptions({
          capabilities: [Capability.Play, Capability.Pause, Capability.SkipToNext, Capability.SkipToPrevious, Capability.Stop],

        });
        await TrackPlayer.reset();
        await TrackPlayer.add(songsList);
        console.log('Player setup successfully and added songslist')
      } catch (e) {
        console.log('Player setup error (likely missing native module):', e);
      }
    }

    setupPlayer();
  }, []);
  return (



    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
    </Stack>
  );
}