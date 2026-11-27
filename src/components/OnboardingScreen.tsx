import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  Pressable,
  Animated,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { SharkMascot } from './SharkMascot';

interface OnboardingScreenProps {
  onStart: () => void;
}

export function OnboardingScreen({ onStart }: OnboardingScreenProps) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(28)).current;
  const btnScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, slideAnim]);

  const handlePressIn = () => {
    Animated.spring(btnScale, { toValue: 0.95, useNativeDriver: true }).start();
  };

  const handlePressOut = () => {
    Animated.spring(btnScale, { toValue: 1, useNativeDriver: true }).start();
  };

  return (
    <SafeAreaView style={styles.container}>
      <Animated.View
        style={[
          styles.content,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
        ]}
      >
        <View style={styles.badge}>
          <Text style={styles.badgeText}>🌊 EDUCAÇÃO FINANCEIRA GAMIFICADA</Text>
        </View>

        <Text style={styles.brandTitle}>
          Tuba<Text style={styles.brandHighlight}>Grana</Text>
        </Text>
        <Text style={styles.subtitle}>
          Domine seu dinheiro em lições rápidas de 3 minutos, ganhe TubaCoins e suba de liga!
        </Text>

        <View style={styles.mascotBox}>
          <SharkMascot
            mood="cool"
            size="lg"
            speech="Bora fazer seu dinheiro trabalhar por você!"
          />
        </View>

        <View style={styles.featuresCard}>
          <View style={styles.featureRow}>
            <Text style={styles.featureIcon}>🎯</Text>
            <Text style={styles.featureText}>Trilhas práticas de orçamento, reserva e juros</Text>
          </View>
          <View style={styles.featureRow}>
            <Text style={styles.featureIcon}>🔥</Text>
            <Text style={styles.featureText}>Ofensiva diária, loja de itens e ranking semanal</Text>
          </View>
        </View>

        <Animated.View style={{ width: '100%', transform: [{ scale: btnScale }] }}>
          <Pressable
            onPress={onStart}
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            style={styles.primaryButton}
          >
            <Text style={styles.primaryButtonText}>COMEÇAR JORNADA 🚀</Text>
          </Pressable>
        </Animated.View>
      </Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E0F2FE',
  },
  content: {
    flex: 1,
    maxWidth: 460,
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: 22,
    paddingVertical: 24,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  badge: {
    backgroundColor: '#0284C7',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#0F172A',
  },
  badgeText: {
    color: '#FFFFFF',
    fontWeight: '900',
    fontSize: 11,
    letterSpacing: 0.6,
  },
  brandTitle: {
    fontSize: 42,
    fontWeight: '900',
    color: '#0F172A',
    letterSpacing: -1,
    marginTop: 6,
  },
  brandHighlight: {
    color: '#0284C7',
  },
  subtitle: {
    fontSize: 15,
    color: '#334155',
    textAlign: 'center',
    fontWeight: '600',
    lineHeight: 21,
    paddingHorizontal: 8,
  },
  mascotBox: {
    marginVertical: 8,
  },
  featuresCard: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 3,
    borderColor: '#0F172A',
    padding: 16,
    gap: 12,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 0,
    elevation: 3,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  featureIcon: {
    fontSize: 20,
  },
  featureText: {
    flex: 1,
    fontSize: 14,
    fontWeight: '700',
    color: '#1E293B',
  },
  primaryButton: {
    width: '100%',
    backgroundColor: '#22C55E',
    borderWidth: 3,
    borderColor: '#0F172A',
    borderRadius: 18,
    paddingVertical: 16,
    alignItems: 'center',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.25,
    shadowRadius: 0,
    elevation: 5,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontWeight: '900',
    fontSize: 17,
    letterSpacing: 0.5,
  },
});