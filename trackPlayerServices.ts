import TrackPlayer, { Event } from 'react-native-track-player';

export default async function PlaybackService() {
    TrackPlayer.addEventListener(Event.PlaybackState, async (state) => {
        console.log(state);
    });

    TrackPlayer.addEventListener(Event.PlaybackQueueEnded, async () => {
        console.log('PlaybackQueueEnded');
    });

    TrackPlayer.addEventListener(Event.PlaybackProgressUpdated, async (progress) => {
        console.log(progress);
    });

    TrackPlayer.addEventListener(Event.RemotePlay, () => TrackPlayer.play());
    TrackPlayer.addEventListener(Event.RemotePause, () => TrackPlayer.pause());
    TrackPlayer.addEventListener(Event.RemoteNext, () => TrackPlayer.skipToNext());
    TrackPlayer.addEventListener(Event.RemotePrevious, () => TrackPlayer.skipToPrevious());
}