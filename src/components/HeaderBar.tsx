import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface HeaderBarProps {
  streak: number;
  coins: number;
  xp: number;
  level: number;
}

export function HeaderBar({ streak, coins, xp, level }: HeaderBarProps) {
  return (
    <View style={styles.container}>
      <View style={styles.brandBadge}>
        <Text style={styles.sharkIcon}>🦈</Text>
        <View>
          <Text style={styles.brandTitle}>Tubagrana</Text>
          <Text style={styles.levelText}>Nível {level} • {xp} XP</Text>
        </View>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statPill}>
          <Text style={styles.statEmoji}>🔥</Text>
          <Text style={styles.statValue}>{streak}</Text>
        </View>
        <View style={[styles.statPill, styles.coinPill]}>
          <Text style={styles.statEmoji}>🪙</Text>
          <Text style={[styles.statValue, styles.coinValue]}>{coins}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 14,
    backgroundColor: '#0F172A',
    borderBottomWidth: 1,
    borderBottomColor: '#1E293B',
  },
  brandBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  sharkIcon: {
    fontSize: 30,
  },
  brandTitle: {
    color: '#F8FAFC',
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  levelText: {
    color: '#38BDF8',
    fontSize: 12,
    fontWeight: '600',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  statPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E293B',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 4,
  },
  coinPill: {
    backgroundColor: 'rgba(245, 158, 11, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(245, 158, 11, 0.4)',
  },
  statEmoji: {
    fontSize: 14,
  },
  statValue: {
    color: '#F8FAFC',
    fontWeight: '700',
    fontSize: 14,
  },
  coinValue: {
    color: '#FBBF24',
  },
});
