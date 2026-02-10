import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { useState } from 'react';
import {
  Keyboard,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';

export default function LandingPage() {
  const [gameCode, setGameCode] = useState('');

  const onJoinGame = () => {
    if (gameCode.trim().length === 0) {
      alert('Please enter a game code');
      return;
    }

    if (gameCode === '0000') {
      router.push('/about');
      return;
    }

    if (gameCode === '0') {
      router.push('/game');
      return;
    }

    alert(`Joining game ${gameCode}`);
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <View style={styles.container}>

        <View></View>

        <View>
          <Text style={styles.instruction}>Enter a game PIN to play!</Text>
          <View style={styles.centerCard}>
            <TextInput
              style={styles.input}
              placeholder="GAME PIN"
              placeholderTextColor="#aaa"
              keyboardType="number-pad"
              value={gameCode}
              onChangeText={setGameCode}
            />

            <TouchableOpacity style={styles.joinButton} onPress={onJoinGame}>
              <Text style={styles.joinButtonText}>JOIN GAME</Text>
            </TouchableOpacity>
          </View>
        </View>

        
        <TouchableOpacity
        onPress={() => router.push('/create')}
        style={{ alignSelf: 'center' }}
        >
          <Ionicons
            name="add-circle"
            color="#fff"
            size={40}
            style={{ alignSelf: 'center' }}
          />
          <Text style={{ color: '#fff', fontSize: 16, marginTop: 4 }}>
            New Game
          </Text>
        </TouchableOpacity>
      </View>
    </TouchableWithoutFeedback>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'relative',
    backgroundColor: 'transparent',
    justifyContent: 'space-between',
    paddingBottom: 40,
  },
  instruction: {
    textAlign: 'center',
    fontSize: 20,
    color: '#ddd',
    marginBottom: 16,
  },
  centerCard: {
    backgroundColor: '#fff',
    marginHorizontal: 24,
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
  },
  input: {
    width: '100%',
    borderWidth: 2,
    borderColor: '#ddd',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    fontSize: 18,
    textAlign: 'center',
    letterSpacing: 2,
    marginBottom: 20,
  },
  joinButton: {
    backgroundColor: '#ebebeb',
    width: '100%',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  joinButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000',
  }
});
