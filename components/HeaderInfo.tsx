import { Image, StyleSheet, Text, View } from "react-native";

export default function HeaderInfo() {
    return (
        <View style={styles.infoContainer}>
            <Text style={styles.infoText}>A mix of some random english songs</Text>

            <View style={styles.infoLogoContainer}>
                <Image style={{ width: 27, height: 27 }} source={require('@/assets/images/spotify.png')} />
                <Text style={{ fontSize: 12, alignSelf: 'center', color: '#ffffffbb', paddingLeft: 10, fontWeight: '600' }}>Made for kaustubh</Text>
            </View>
            <Text style={styles.infoText}>12,132 saves . 3h 6min</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    infoContainer: {
        flexDirection: 'column',
        marginTop: 15,
        paddingHorizontal: 20,
    },
    infoText: {
        fontSize: 12.5,
        color: '#ffffffb3',
        fontWeight: '400',
        paddingTop: 10
    },
    infoLogoContainer: {
        paddingTop: 8,
        flexDirection: 'row'
    },
});
