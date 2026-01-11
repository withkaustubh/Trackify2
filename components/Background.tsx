import { StyleSheet, StatusBar, View, ViewProps } from "react-native";
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';

export default function Background({ children }: ViewProps) {
  return (
      <BlurView intensity={50} tint="light" style={styles.blurWrapper}>
        <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
        <LinearGradient
          colors={['rgba(128, 141, 137, 1)', 'rgba(25, 31, 29, 1)', 'rgba(0, 0, 0, 1)']}
          style={StyleSheet.absoluteFill}
        />
        <View style={styles.container}>
            {children}
        </View>
      </BlurView>
  );
}

const styles = StyleSheet.create({
  blurWrapper: {
    flex: 1,
    justifyContent: 'center',
  },
  container: {
    flex: 1,
  },
});
