import { Slot, Stack } from 'expo-router';
import { Image, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeLayout() {
  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <View style={styles.container}>
          <View style={styles.topBar}>
            <Image
              source={require('@/assets/images/nextplay.png')}
              style={styles.logo}
            />
          </View>
          <Image
            source={require('@/assets/images/football-BG.png')}
            style={styles.floatingFootball}
            resizeMode="contain"
          />
          <Slot />
        </View>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  container: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  topBar: {
    height: 60,
    backgroundColor: '#1e3a5f',
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    height: 40,
    width: 120,
    resizeMode: 'contain',
  },
  floatingFootball: {
    position: 'absolute',
    width: 600,
    height: 600,
    left: '50%',
    marginLeft: -300,
    top: '50%',
    marginTop: -300,
    zIndex: 0,
  },
});
