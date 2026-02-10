import { Button } from '@/components/Button';
import CardPicker from '@/components/CardPicker';
import { Image } from 'expo-image';
import { Stack, router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const CARDS = [
  { label: 'pass+2', image: require('@/assets/images/Cards/card-pass.png') },
  { label: 'rush+2', image: require('@/assets/images/Cards/card-rush.png') },
  { label: 'first down+5', image: require('@/assets/images/Cards/card-firstdown.png') },
  { label: 'touchdown+10', image: require('@/assets/images/Cards/card-touchdown.png') },
];

export default function GamePage() {
  const [isModalVisible, setIsModalVisible] = useState<boolean>(false);
  const [isHostModalVisible, setIsHostModalVisible] = useState<boolean>(false);
  const [selectedGuess, setSelectedGuess] = useState<string | null>(null);
  const [score, setScore] = useState<number>(0);

  const onAddGuess = () => {
    setIsModalVisible(true);
  };

  const onModalClose = () => {
    setIsModalVisible(false);
  };

  const handleGuess = (guess: string) => {
    setSelectedGuess(guess);
    setIsModalVisible(false);
  };

  const handleHostAction = (action: string) => {
    const points = parseInt(action.split('+')[1]);
    if (selectedGuess === action) {
      setScore(prev => prev + points);
      alert(`Correct! +${points} points`);
    } else {
      alert(`Wrong! The answer was ${action}. Your guess was ${selectedGuess || 'none'}.`);
    }
    setSelectedGuess(null); // Clear guess after host submits result
    setIsHostModalVisible(false);
  };

  const resetScore = () => {
    setScore(0);
    setSelectedGuess(null);
    alert('Score and guess reset!');
  };

  return (
    <>
      <Stack.Screen options={{
        headerShown: false
      }} />

      <View style={styles.container}>
        <View style={styles.gameTopBar}>
          <TouchableOpacity onPress={() => {
            router.replace('/(home)/(tabs)');
          }} style={styles.exitButton}>
            <Text style={styles.exitText}>Exit</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setIsHostModalVisible(true)} style={styles.hostButton}>
            <Text style={styles.hostText}>HOST</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.scoreContainer}>
        <Text style={styles.scoreLabel}>SCORE</Text>
        <Text style={styles.scoreValue}>{score}</Text>
      </View>
      
      <View style={styles.content}>
        {selectedGuess ? (
          <>
            <Text style={styles.guessLabel}>Your current guess:</Text>
            <Image 
              source={CARDS.find(c => c.label === selectedGuess)?.image} 
              style={styles.selectedCardImage} 
              contentFit="contain" 
            />
            <Text style={styles.selectedGuessText}>{selectedGuess}</Text>
          </>
        ) : (
          <>
            <Text style={styles.title}>Welcome to the Game!</Text>
            <Text style={styles.subtitle}>Press the button below to make your guess.</Text>
          </>
        )}
      </View>

      <View style={styles.footerContainer}>
        <Button label={selectedGuess ? "Change Guess" : "Guess"} theme="primary" icon="question-circle" onPress={onAddGuess} />
        <TouchableOpacity onPress={resetScore} style={styles.resetButton}>
          <Text style={styles.resetButtonText}>RESET SCORE</Text>
        </TouchableOpacity>
      </View>

      <CardPicker isVisible={isModalVisible} onClose={onModalClose}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.guessOptions}>
          {CARDS.map((card) => (
            <TouchableOpacity 
              key={card.label} 
              onPress={() => handleGuess(card.label)}
              style={styles.cardButton}
            >
              <Image source={card.image} style={styles.cardImage} contentFit="contain" />
            </TouchableOpacity>
          ))}
        </ScrollView>
      </CardPicker>

      <CardPicker isVisible={isHostModalVisible} onClose={() => setIsHostModalVisible(false)}>
        <View style={{ flex: 1, alignItems: 'center' }}>
          <Text style={styles.hostTitle}>Set Correct Outcome</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.guessOptions}>
            {CARDS.map((card) => (
              <TouchableOpacity 
                key={card.label} 
                onPress={() => handleHostAction(card.label)}
                style={styles.cardButton}
              >
                <Image source={card.image} style={styles.cardImage} contentFit="contain" />
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </CardPicker>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'transparent',
    alignItems: 'center',
    width: '100%',
  },
  gameTopBar: {
    width: '100%',
    height: 60,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    position: 'absolute',
    top: -60,
    zIndex: 10,
  },
  exitButton: {
    padding: 8,
  },
  exitText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  hostButton: {
    padding: 8,
  },
  hostText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  scoreContainer: {
    marginTop: 20,
    alignItems: 'center',
    backgroundColor: '#3a3f45',
    paddingHorizontal: 30,
    paddingVertical: 10,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: '#ffffff',
  },
  scoreLabel: {
    color: '#aaa',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 1.5,
  },
  scoreValue: {
    color: '#fff',
    fontSize: 32,
    fontWeight: '900',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    color: '#fff',
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#fff',
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  guessLabel: {
    fontSize: 20,
    color: '#ddd',
    marginBottom: 10,
  },
  selectedGuessText: {
    fontSize: 24,
    color: '#ffd33d',
    fontWeight: 'bold',
    textTransform: 'uppercase',
    marginTop: 10,
  },
  selectedCardImage: {
    width: 150,
    height: 220,
  },
  footerContainer: {
    flex: 1 / 3,
    alignItems: 'center',
    gap: 10,
  },
  resetButton: {
    marginTop: 10,
    padding: 10,
  },
  resetButtonText: {
    color: '#ff6666',
    fontSize: 14,
    fontWeight: 'bold',
    textDecorationLine: 'underline',
  },
  hostTitle: {
    color: '#ffd33d',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 5,
  },
  guessOptions: {
    flexDirection: 'row',
    paddingVertical: 10,
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  cardButton: {
    alignItems: 'center',
    marginHorizontal: 10,
  },
  cardImage: {
    width: 120,
    height: 180,
  },
});
