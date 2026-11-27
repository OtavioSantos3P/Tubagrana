import React, { useEffect, useRef } from 'react';
import { View, Text, Image, Animated, StyleSheet } from 'react-native';

const MASCOT_IMAGE = require('../../assets/tuba-mascote.png');

interface SharkMascotProps {
  mood?: 'cool' | 'celebrate' | 'teach';
  speech?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function SharkMascot({ mood = 'cool', speech, size = 'md' }: SharkMascotProps) {
  const dimension = size === 'lg' ? 146 : size === 'sm' ? 74 : 108;
  const floatAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.85)).current;

  useEffect(() => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 5,
      tension: 80,
      useNativeDriver: true,
    }).start();

    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, {
          toValue: -7,
          duration: 1300,
          useNativeDriver: true,
        }),
        Animated.timing(floatAnim, {
          toValue: 0,
          duration: 1300,
          useNativeDriver: true,
        }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [floatAnim, scaleAnim]);

  const badgeIcon = mood === 'celebrate' ? '🏆' : mood === 'teach' ? '💡' : '🦈';

  return (
    <View style={styles.wrapper}>
      {speech && (
        <Animated.View style={[styles.speechBubble, { transform: [{ scale: scaleAnim }] }]}>
          <Text style={styles.speechText}>{speech}</Text>
          <View style={styles.speechTail} />
        </Animated.View>
      )}

      <Animated.View
        style={[
          styles.avatarContainer,
          { transform: [{ translateY: floatAnim }, { scale: scaleAnim }] },
        ]}
      >
        <View
          style={[
            styles.avatarFrame,
            {
              width: dimension,
              height: dimension,
              borderRadius: dimension / 2,
            },
          ]}
        >
          <Image
            source={MASCOT_IMAGE}
            style={{
              width: dimension - 6,
              height: dimension - 6,
              borderRadius: (dimension - 6) / 2,
            }}
            resizeMode="cover"
          />
        </View>
        <View style={styles.moodBadge}>
          <Text style={styles.moodBadgeText}>{badgeIcon}</Text>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  speechBubble: {
    backgroundColor: '#FFFFFF',
    borderWidth: 3,
    borderColor: '#0F172A',
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingVertical: 11,
    marginBottom: 14,
    maxWidth: 310,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 0,
    elevation: 4,
    position: 'relative',
  },
  speechText: {
    color: '#0F172A',
    fontWeight: '800',
    fontSize: 15,
    lineHeight: 20,
    textAlign: 'center',
  },
  speechTail: {
    position: 'absolute',
    bottom: -9,
    alignSelf: 'center',
    width: 14,
    height: 14,
    backgroundColor: '#FFFFFF',
    borderRightWidth: 3,
    borderBottomWidth: 3,
    borderColor: '#0F172A',
    transform: [{ rotate: '45deg' }],
  },
  avatarContainer: {
    position: 'relative',
  },
  avatarFrame: {
    backgroundColor: '#BAE6FD',
    borderWidth: 3.5,
    borderColor: '#0F172A',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.22,
    shadowRadius: 0,
    elevation: 5,
  },
  moodBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    backgroundColor: '#FACC15',
    borderWidth: 2.5,
    borderColor: '#0F172A',
    borderRadius: 16,
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  moodBadgeText: {
    fontSize: 15,
  },
});