import { songsList } from "@/assets/Songs";
import Background from "@/components/Background";
import ControlBar from "@/components/ControlBar";
import CoverArt from "@/components/CoverArt";
import HeaderInfo from "@/components/HeaderInfo";
import ListView from "@/components/ListView";
import SplashVideo from "@/components/SplashScreen";
import TrackControl from "@/components/TrackControl";
import { useEffect, useState } from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";
import TrackPlayer, { State } from "react-native-track-player";


export default function Index() {
  const [isLoading, setIsLoading] = useState(true);
  const [TrackIndex, setTrackIndex] = useState(0);
  const currentSong = songsList[TrackIndex];
  const [localIsPlaying, setLocalIsPlaying] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 7000);

    const trackPoller = setInterval(async () => {
      try {
        const index = await TrackPlayer.getActiveTrackIndex();
        if (index !== undefined && index !== null) {
          setTrackIndex((prev) => (prev !== index ? index : prev));
        }
      } catch (e) {

      }
    }, 1000);

    return () => {
      clearTimeout(timer);
      clearInterval(trackPoller);
    };
  }, []);

  async function TogglePlayPause() {
    try {
      const currentState = await TrackPlayer.getPlaybackState();
      console.log('Toggle currentState:', currentState); // Debug

      if (currentState.state === State.Playing) {
        await TrackPlayer.pause();
        setLocalIsPlaying(false);
      } else {
        await TrackPlayer.play();
        // Poll 
        const checkState = setInterval(async () => {
          const newState = await TrackPlayer.getPlaybackState();
          if (newState.state === State.Playing) {
            setLocalIsPlaying(true);
            clearInterval(checkState);
          }
        }, 100);
        setTimeout(() => clearInterval(checkState), 2000);
      }
    } catch (error) {
      console.error('Toggle error:', error);
    }
  }

  const playTrack = async (index?: number) => {
    try {
      const trackId = index ?? TrackIndex;
      await TrackPlayer.skip(trackId);
      await TrackPlayer.play();
      setLocalIsPlaying(true);
    } catch (e) {
      console.log(e);
    }
  };

  if (isLoading) {
    return <SplashVideo />;
  }

  return (
    <SafeAreaProvider>
      <Background>
        <CoverArt artwork={currentSong?.artwork ?? '@/assets/images/spotify.png'} />
        <HeaderInfo />
        <ControlBar localIsPlaying={localIsPlaying} TogglePlayPause={TogglePlayPause} />
        <ListView setTrackIndex={setTrackIndex} playTrack={playTrack} />
        <TrackControl TrackIndex={TrackIndex} localIsPlaying={localIsPlaying} TogglePlayPause={TogglePlayPause} />
      </Background>
    </SafeAreaProvider>
  );
}
