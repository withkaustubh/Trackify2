import { Ionicons } from "@expo/vector-icons";
import MaskedView from "@react-native-masked-view/masked-view";
import React, { useState } from "react";
import { Image, StyleSheet, TouchableOpacity, View } from "react-native";
type Props = {
    localIsPlaying: boolean;
    TogglePlayPause: () => void;
}
export default function ControlBar({ localIsPlaying, TogglePlayPause }: Props) {

    const [isLiked, setIsLiked] = useState(false);
    const scale = isLiked ? 1.1 : 1;

    const [isArrow, setIsArrow] = useState(false);

    return (
        <View style={styles.ListControlContainer}>

            <View style={{ width: 40, height: 40 }}>
                <Image style={styles.mainImage} source={require('@/assets/images/hog.png')} />
                <Image style={styles.overlayBorder} source={require('@/assets/images/rounded-rectangle.png')} />
            </View>

            <TouchableOpacity activeOpacity={0.7}>
                <Image style={{ tintColor: '#ffffffb3', width: 25, height: 25, marginLeft: 15 }} source={require('@/assets/images/arrow-down.png')} />
            </TouchableOpacity>
            <TouchableOpacity activeOpacity={0.7} onPress={() => { setIsLiked(!isLiked) }}>
                <Ionicons
                    name={isLiked ? "heart" : "heart-outline"}
                    size={25}
                    color={isLiked ? "#28FF38" : "#ffffffb3"}
                    style={{ marginLeft: 15, transform: [{ scale: scale }] }}

                />
            </TouchableOpacity>
            <TouchableOpacity activeOpacity={0.7}>
                <Image style={{ tintColor: '#ffffffb3', width: 25, height: 25, marginLeft: 25, transform: [{ rotate: '90deg' }] }} source={require('@/assets/images/option.png')} />
            </TouchableOpacity>

            <View style={styles.rightIcons}>
                <TouchableOpacity activeOpacity={0.7} onPress={() => { setIsArrow(!isArrow) }}>
                    <MaskedView style={{ width: 30, height: 30 }}
                        maskElement={
                            <Image style={{ tintColor: '#ffffffb3', width: 30, height: 30 }} source={require('@/assets/images/arrow.png')} />
                        }
                    >
                        <View style={{ width: '100%', height: '100%', backgroundColor: isArrow ? '#28FF38' : '#ffffffb3' }} />
                    </MaskedView>
                </TouchableOpacity>

                <TouchableOpacity
                    activeOpacity={0.7}
                    onPress={TogglePlayPause}
                >
                    {localIsPlaying ? (
                        <Image style={{ tintColor: '#28FF38', marginHorizontal: 10, width: 50, height: 50 }} source={require('@/assets/images/pause.png')} />
                    ) : (
                        <Image style={{ width: 70, height: 70 }} source={require('@/assets/images/play-button.png')} />
                    )}
                </TouchableOpacity>
            </View>
        </View >
    );
}

const styles = StyleSheet.create({
    ListControlContainer: {
        flexDirection: 'row',
        marginTop: 20,
        paddingHorizontal: 20,
        alignItems: 'center',
    },
    mainImage: {
        width: '50%',
        height: '80%',
        marginLeft: 5,
        marginTop: 3
    },
    overlayBorder: {
        position: 'absolute',
        tintColor: 'white',
        top: 0,
        left: -5,
        right: 0,
        bottom: 0,
        width: '100%',
        height: '100%',
        zIndex: 1,
    },
    rightIcons: {
        position: 'absolute',
        right: 20,
        flexDirection: 'row',
        alignItems: 'center'
    },
});
