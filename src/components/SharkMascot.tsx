import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

const MASCOT_IMAGE = require('../../assets/tuba-mascote.png');
interface SharkMascotProps {
  mood?: 'cool' | 'celebrate' | 'teach';
  speech?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function SharkMascot({ speech, size = 'md' }: SharkMascotProps) {
  const dimension = size === 'lg' ? 148 : size === 'sm' ? 76 : 108;

  return (
    <View style={styles.wrapper}>
      {speech && (
        <View style={styles.speechBubble}>
          <Text style={styles.speechText}>{speech}</Text>
          <View style={styles.speechTail} />
        </View>
      )}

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
    borderRadius: 18,
    paddingHorizontal: 18,
    paddingVertical: 10,
    marginBottom: 14,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.16,
    shadowRadius: 0,
    elevation: 3,
    position: 'relative',
  },
  speechText: {
    color: '#0F172A',
    fontWeight: '900',
    fontSize: 16,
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
  avatarFrame: {
    backgroundColor: '#BAE6FD',
    borderWidth: 3,
    borderColor: '#0F172A',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 0,
    elevation: 4,
  },
});