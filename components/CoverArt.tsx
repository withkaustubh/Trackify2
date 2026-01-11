import { Image, StyleSheet, View } from "react-native";

export default function CoverArt({ artwork }: { artwork: string }) {
    return (
        <View style={styles.shadowWrapper}>
            <Image
                source={{ uri: artwork }}
                style={styles.CoverImage}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    shadowWrapper: {
        width: 260,
        height: 260,
        alignSelf: 'center',
        marginTop: 65,
        backgroundColor: '#fff',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.5,
        shadowRadius: 5,
        elevation: 10,
        borderRadius: 5,
    },
    CoverImage: {
        width: 260,
        height: 260,
        borderRadius: 5,
        alignSelf: 'center',
        elevation: 10
    },
});
