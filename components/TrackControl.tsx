import { songsList } from '@/assets/Songs';
import Slider from '@react-native-community/slider';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import TrackPlayer, { useProgress } from 'react-native-track-player';



export default function TrackControl({ TrackIndex, localIsPlaying, TogglePlayPause }: { TrackIndex: number, localIsPlaying: boolean, TogglePlayPause: () => void }) {
    const insets = useSafeAreaInsets();
    const currentSong = songsList[TrackIndex];
    const artwork = currentSong?.artwork ?? '@/assets/images/spotify.png';
    const progress = useProgress();

    return (


        <TouchableOpacity style={[styles.trackControlContainer, { bottom: insets.bottom }]}>
            <Image source={{ uri: artwork }} style={styles.trackControlImage} />
            <View>
                <Text style={styles.TrackName}>{currentSong?.title}</Text>
                <Text style={styles.ArtistName}> . {currentSong?.artist}</Text>
            </View>

            <View style={styles.trackControlButtonsContainer}>
                <TouchableOpacity>
                    <Image style={styles.ControlButton} source={require('@/assets/images/previous.png')} />
                </TouchableOpacity>
                <TouchableOpacity onPress={TogglePlayPause}>
                    {localIsPlaying ? (
                        <Image style={styles.ControlButton} source={require('@/assets/images/pause2.png')} />
                    ) : (
                        <Image style={styles.ControlButton} source={require('@/assets/images/play.png')} />
                    )}
                </TouchableOpacity>
                <TouchableOpacity>
                    <Image style={styles.ControlButton} source={require('@/assets/images/next.png')} />
                </TouchableOpacity>

            </View>
            <Slider
                style={styles.slider}
                minimumValue={0}
                maximumValue={progress.duration}
                minimumTrackTintColor="#ffffff"
                maximumTrackTintColor="rgba(255,255,255,0.3)"
                thumbTintColor="transparent"
                step={0.1}
                value={progress.position}
                onSlidingComplete={async (value) => {
                    await TrackPlayer.seekTo(value);
                }}
            />
        </TouchableOpacity>


    )
}

const styles = StyleSheet.create({
    trackControlContainer: {
        width: '100%',
        height: 60,
        borderRadius: 5,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(25, 31, 29, 1)',
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        paddingVertical: 10,
    },
    slider: {
        width: '95%',
        height: 4,
        position: 'absolute',
        bottom: 5,
        left: 60,

    },
    trackControlButtonsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        position: 'absolute',
        right: 0,
        marginHorizontal: 15,
    },
    trackControlImage: {
        width: 50,
        height: 50,
        borderRadius: 5,
        marginHorizontal: 15,
    },
    TrackName: {
        fontSize: 14,
        fontWeight: '500',
        color: '#ffffffec',
    },
    ArtistName: {
        fontSize: 12,
        fontWeight: '400',
        color: '#ffffffb7',
    },
    ControlButton: {
        width: 17,
        height: 17,
        tintColor: '#ffffffe0',
        marginHorizontal: 10,
    },
})