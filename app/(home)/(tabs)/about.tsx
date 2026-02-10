import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';

const PlaceholderImage = require('@/assets/images/product.png');

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        <Image source={PlaceholderImage} style={styles.image} />
        <Text style={styles.caption}>
          Want to play with real cards? Check out our physical version on Amazon, or vist our website!
        </Text>
      </View>
    </View>

  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    color: '#fff',
  },
  imageContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: 320,
    height: 440,
    borderRadius: 18,
  },
  caption: {
    marginTop: 12,
    color: '#fff',
    fontSize: 14,
    textAlign: 'center',
    paddingHorizontal: 24,
  },
});
