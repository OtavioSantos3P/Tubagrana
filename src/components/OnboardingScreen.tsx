import React from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from 'react-native';
import { SharkMascot } from './SharkMascot';

interface OnboardingScreenProps {
  onStart: () => void;
}

/**
 * Tela 1 do wireframe: "TubaGrana onboarding/Home"
 * Balão "Aprenda e conquiste!", mascote tubarão de terno e botão "Iniciar"
 */
export function OnboardingScreen({ onStart }: OnboardingScreenProps) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.brandTitle}>TubaGrana</Text>
        <Text style={styles.brandSubtitle}>Educação Financeira Gamificada</Text>

        <View style={styles.mascotStage}>
          <SharkMascot mood="cool" speech="Aprenda e conquiste!" size="lg" />
        </View>

        <View style={styles.highlights}>
          <Text style={styles.highlightItem}>🧭 Trilhas rápidas em mapa interativo</Text>
          <Text style={styles.highlightItem}>🪙 Ganhe TubaCoins acertando quizzes</Text>
          <Text style={styles.highlightItem}>🏆 Suba na Liga Tubarão toda semana</Text>
        </View>

        <TouchableOpacity style={styles.startButton} onPress={onStart} activeOpacity={0.85}>
          <Text style={styles.startButtonText}>Iniciar</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E0F2FE',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    ...(Platform.OS === 'web' ? { minHeight: '100vh' as any } : {}),
  },
  card: {
    width: '100%',
    maxWidth: 420,
    backgroundColor: '#FFFFFF',
    borderRadius: 28,
    borderWidth: 3,
    borderColor: '#0F172A',
    padding: 28,
    alignItems: 'center',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.18,
    shadowRadius: 0,
    elevation: 6,
  },
  brandTitle: {
    fontSize: 34,
    fontWeight: '900',
    color: '#0F172A',
    letterSpacing: -0.5,
  },
  brandSubtitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0284C7',
    marginTop: 2,
    marginBottom: 24,
  },
  mascotStage: {
    marginVertical: 16,
  },
  highlights: {
    width: '100%',
    backgroundColor: '#F0F9FF',
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#BAE6FD',
    padding: 14,
    gap: 8,
    marginTop: 12,
    marginBottom: 24,
  },
  highlightItem: {
    color: '#0F172A',
    fontSize: 14,
    fontWeight: '700',
  },
  startButton: {
    width: '100%',
    backgroundColor: '#38BDF8',
    borderWidth: 3,
    borderColor: '#0F172A',
    borderRadius: 999,
    paddingVertical: 15,
    alignItems: 'center',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 0,
    elevation: 4,
  },
  startButtonText: {
    color: '#0F172A',
    fontSize: 20,
    fontWeight: '900',
  },
});
