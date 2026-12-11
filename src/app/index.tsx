import React, { useState, useEffect } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  Pressable,
  StyleSheet,
  LayoutChangeEvent,
} from 'react-native';

interface Target {
  id: string;
  emoji: string;
  isBomb: boolean;
  x: number;
  y: number;
}

const FRUITS = ['🍎', '🍊', '🍉', '🍇', '🍓'];
const TARGET_SIZE = 68;

export default function FruitPopScreen() {
  const [score, setScore] = useState<number>(0);
  const [lives, setLives] = useState<number>(3);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [arenaSize, setArenaSize] = useState<{ width: number; height: number }>({
    width: 0,
    height: 0,
  });
  const [targets, setTargets] = useState<Target[]>([]);

  const handleArenaLayout = (event: LayoutChangeEvent) => {
    const { width, height } = event.nativeEvent.layout;
    setArenaSize({ width, height });
  };

  const handleStartRound = () => {
    setScore(0);
    setLives(3);
    setTargets([]);
    setIsPlaying(true);
  };

  useEffect(() => {
    if (!isPlaying || arenaSize.width === 0 || arenaSize.height === 0) return;

    const spawnInterval = setInterval(() => {
      const isBomb = Math.random() < 0.28; // ~28% chance of spawning a bomb
      const emoji = isBomb
        ? '💣'
        : FRUITS[Math.floor(Math.random() * FRUITS.length)];

      const maxX = Math.max(0, arenaSize.width - TARGET_SIZE);
      const maxY = Math.max(0, arenaSize.height - TARGET_SIZE);

      const newTarget: Target = {
        id: `${Date.now()}-${Math.random()}`,
        emoji,
        isBomb,
        x: Math.floor(Math.random() * maxX),
        y: Math.floor(Math.random() * maxY),
      };

      setTargets((prev) => [...prev.slice(-7), newTarget]); // keep max 8 on screen
    }, 750);

    return () => clearInterval(spawnInterval);
  }, [isPlaying, arenaSize]);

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
      <View style={styles.arena} onLayout={handleArenaLayout}>
        {!isPlaying ? (
          <View style={styles.startBox}>
            <Text style={styles.eyebrow}>REFLEX ARCADE</Text>
            <Text style={styles.title}>Fruit Pop</Text>
            <Text style={styles.instructions}>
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
          targets.map((item) => (
            <View
              key={item.id}
              style={[
                styles.targetTile,
                item.isBomb ? styles.bombTile : styles.fruitTile,
                { left: item.x, top: item.y },
              ]}
            >
              <Text style={styles.targetEmoji}>{item.emoji}</Text>
            </View>
          ))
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
  instructions: {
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
  targetTile: {
    position: 'absolute',
    width: TARGET_SIZE,
    height: TARGET_SIZE,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
  },
  fruitTile: {
    backgroundColor: '#F4F8FD',
    borderColor: '#BFDBFE',
  },
  bombTile: {
    backgroundColor: '#FEF2F2',
    borderColor: '#FECACA',
  },
  targetEmoji: {
    fontSize: 32,
  },
});