import { StatusBar } from 'expo-status-bar';
import { VideoView, useVideoPlayer } from 'expo-video';
import { Dimensions, StyleSheet, View } from "react-native";

const { width, height } = Dimensions.get('screen');
const isPortrait = height > width;

const splashVideo = isPortrait
    ? require('@/assets/videos/Trackify_mobile.mp4')
    : require('@/assets/videos/Trackify_wide.mp4');

export default function SplashVideo() {
    const player = useVideoPlayer(
        splashVideo,
        (player) => {
            player.loop = false;
            player.muted = true;
            player.play();
        }
    );

    return (
        <View style={styles.container}>
            <StatusBar hidden />
            <VideoView
                style={StyleSheet.absoluteFill}
                player={player}
                contentFit="cover"
                nativeControls={false}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'black',

    },
});