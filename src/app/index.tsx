import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function FruitPopScreen() {
  const [score, setScore] = useState<number>(0);
  const [lives, setLives] = useState<number>(3);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const handleStartRound = () => {
    setScore(0);
    setLives(3);
    setIsPlaying(true);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Top HUD */}
      <View style={styles.hud}>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>SCORE</Text>
          <Text style={styles.statValue}>{score}</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statLabel}>LIVES</Text>
          <Text style={styles.statValue}>{'❤️'.repeat(lives) || '💀'}</Text>
        </View>
      </View>

      {/* Playable Arena */}
      <View style={styles.arena}>
        {!isPlaying ? (
          <View style={styles.startBox}>
            <Text style={styles.eyebrow}>REFLEX ARCADE</Text>
            <Text style={styles.title}>Fruit Pop</Text>
            <Text style={styles.subtitle}>
              Tap ripe fruit to score points. Leave the bombs alone.
            </Text>

            <Pressable
              style={({ pressed }) => [
                styles.primaryButton,
                pressed && styles.primaryButtonPressed,
              ]}
              onPress={handleStartRound}
            >
              <Text style={styles.primaryButtonText}>Start Round</Text>
            </Pressable>
          </View>
        ) : (
          <Text style={styles.activeHint}>Arena active — ready for Commit 3</Text>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EEF3F9',
    padding: 16,
  },
  hud: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
    marginBottom: 14,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#D6E0EC',
  },
  statLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#47586E',
    letterSpacing: 1.4,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '800',
    color: '#0E1B2E',
    fontVariant: ['tabular-nums'],
    marginTop: 2,
  },
  arena: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#D6E0EC',
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  startBox: {
    alignItems: 'center',
    paddingHorizontal: 28,
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: '700',
    color: '#1D5FD6',
    letterSpacing: 1.6,
    marginBottom: 8,
  },
  title: {
    fontSize: 38,
    fontWeight: '900',
    color: '#0E1B2E',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 24,
    color: '#47586E',
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 32,
  },
  primaryButton: {
    backgroundColor: '#1D5FD6',
    paddingVertical: 16,
    paddingHorizontal: 40,
    borderRadius: 12,
    minHeight: 52,
    justifyContent: 'center',
  },
  primaryButtonPressed: {
    opacity: 0.85,
  },
  primaryButtonText: {
    fontSize: 17,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  activeHint: {
    fontSize: 15,
    fontWeight: '600',
    color: '#47586E',
  },
});
