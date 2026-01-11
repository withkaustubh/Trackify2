import { songsList } from "@/assets/Songs";
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";


export default function ListView({ setTrackIndex, playTrack }: { setTrackIndex: (value: number) => void, playTrack: (index?: number) => void }) {
    return (
        <View style={{ flex: 1 }}>
            <FlatList
                style={styles.listContainer}
                data={songsList}
                showsVerticalScrollIndicator={false}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        activeOpacity={0.4}
                        style={styles.listItem}
                        onPress={() => {
                            console.log('item', item);
                            const index = songsList.indexOf(item);
                            console.log('index', index);
                            setTrackIndex(index);
                            playTrack(index);
                        }}
                    >
                        <Image source={{ uri: item.artwork }} style={{ width: 50, height: 50, borderRadius: 5 }} />
                        <View style={styles.SongInfo}>
                            <Text style={styles.SongTitle}>{item.title}</Text>
                            <Text style={styles.SongArtist}>{item.artist}</Text>
                        </View>
                        <TouchableOpacity
                            activeOpacity={0.6}
                            style={{ position: 'absolute', right: 0 }}>
                            <Image source={require('@/assets/images/option.png')} style={{
                                transform: [{ rotate: '90deg' }],
                                tintColor: '#ffffffb3',
                                width: 25,
                                height: 25,
                                marginHorizontal: 15,
                            }} />
                        </TouchableOpacity>
                    </TouchableOpacity>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    listContainer: {
        marginTop: 17,
        marginHorizontal: 15,
        flex: 1,
    },
    listItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 10,
    },
    SongInfo: {
        flexDirection: 'column',
        marginLeft: 10,
    },
    SongTitle: {
        fontSize: 16,
        fontWeight: '400',
        color: '#ffffff',
    },
    SongArtist: {
        fontSize: 14,
        fontWeight: '400',
        color: '#ffffffb3',
    },
});