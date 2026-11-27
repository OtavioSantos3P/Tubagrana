import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  Modal,
  Pressable,
  ScrollView,
  Animated,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { Lesson } from '../types';
import { SharkMascot } from './SharkMascot';

interface QuizModalProps {
  visible: boolean;
  lesson: Lesson | null;
  lives: number;
  doubleXpActive: boolean;
  onLoseLife: () => void;
  onComplete: (xpEarned: number, coinsEarned: number) => void;
  onClose: () => void;
}

export function QuizModal({
  visible,
  lesson,
  lives,
  doubleXpActive,
  onLoseLife,
  onComplete,
  onClose,
}: QuizModalProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const progressAnim = useRef(new Animated.Value(0)).current;
  const shakeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible && lesson) {
      setCurrentIndex(0);
      setSelectedIndex(null);
      setChecked(false);
      setIsCorrect(false);
      setCorrectCount(0);
      setFinished(false);
      progressAnim.setValue(0);
    }
  }, [visible, lesson, progressAnim]);

  useEffect(() => {
    if (!lesson) return;
    const target = finished
      ? 1
      : (currentIndex + (checked ? 1 : 0)) / lesson.questions.length;
    Animated.timing(progressAnim, {
      toValue: target,
      duration: 350,
      useNativeDriver: false,
    }).start();
  }, [currentIndex, checked, finished, lesson, progressAnim]);

  if (!lesson) return null;

  const question = lesson.questions[currentIndex];
  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  const triggerShake = () => {
    Animated.sequence([
      Animated.timing(shakeAnim, { toValue: 10, duration: 60, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: -10, duration: 60, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 8, duration: 60, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 0, duration: 60, useNativeDriver: true }),
    ]).start();
  };

  const handleCheck = () => {
    if (selectedIndex === null) return;
    const correct = selectedIndex === question.correctIndex;
    setIsCorrect(correct);
    setChecked(true);
    if (correct) {
      setCorrectCount((c) => c + 1);
    } else {
      triggerShake();
      onLoseLife();
    }
  };

  const handleNext = () => {
    if (lives <= 0 && !isCorrect) {
      onClose();
      return;
    }
    if (currentIndex + 1 < lesson.questions.length) {
      setCurrentIndex((i) => i + 1);
      setSelectedIndex(null);
      setChecked(false);
    } else {
      setFinished(true);
    }
  };

  const baseXp = lesson.xpReward;
  const totalXp = doubleXpActive ? baseXp * 2 : baseXp;
  const coinsEarned = lesson.coinReward;
  const accuracy = Math.round((correctCount / lesson.questions.length) * 100);

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <SafeAreaView style={styles.container}>
        {/* Topo do Quiz */}
        <View style={styles.topBar}>
          <Pressable onPress={onClose} style={styles.closeBtn}>
            <Text style={styles.closeBtnText}>✕</Text>
          </Pressable>

          <View style={styles.progressTrack}>
            <Animated.View style={[styles.progressFill, { width: progressWidth }]} />
          </View>

          <View style={styles.livesBadge}>
            <Text style={styles.livesText}>❤️ {lives}</Text>
          </View>
        </View>

        {finished ? (
          <View style={styles.resultContainer}>
            <SharkMascot
              mood="celebrate"
              size="lg"
              speech="Mandou bem demais! Mais um passo rumo ao topo!"
            />

            <Text style={styles.resultTitle}>Lição Concluída!</Text>
            <Text style={styles.resultSubtitle}>{lesson.title}</Text>

            <View style={styles.statsRow}>
              <View style={[styles.statCard, { borderColor: '#22C55E' }]}>
                <Text style={styles.statLabel}>PRECISÃO</Text>
                <Text style={[styles.statValue, { color: '#16A34A' }]}>{accuracy}%</Text>
              </View>
              <View style={[styles.statCard, { borderColor: '#3B82F6' }]}>
                <Text style={styles.statLabel}>XP GANHO</Text>
                <Text style={[styles.statValue, { color: '#2563EB' }]}>+{totalXp}</Text>
              </View>
              <View style={[styles.statCard, { borderColor: '#EAB308' }]}>
                <Text style={styles.statLabel}>TUBACOINS</Text>
                <Text style={[styles.statValue, { color: '#CA8A04' }]}>+{coinsEarned}</Text>
              </View>
            </View>

            <Pressable
              style={styles.finishButton}
              onPress={() => onComplete(totalXp, coinsEarned)}
            >
              <Text style={styles.finishButtonText}>RESGATAR RECOMPENSA 🪙</Text>
            </Pressable>
          </View>
        ) : (
          <ScrollView contentContainerStyle={styles.quizContent}>
            <View style={styles.typeTag}>
              <Text style={styles.typeTagText}>
                {question.type === 'math'
                  ? '🧮 CÁLCULO RÁPIDO'
                  : question.type === 'true_false'
                  ? '⚖️ VERDADEIRO OU FALSO'
                  : '💡 DESAFIO FINANCEIRO'}
              </Text>
            </View>

            <Text style={styles.promptText}>{question.prompt}</Text>

            <Animated.View style={{ gap: 12, transform: [{ translateX: shakeAnim }] }}>
              {question.options.map((opt, idx) => {
                const isSelected = selectedIndex === idx;
                let cardStyle = styles.optionCard;
                if (checked) {
                  if (idx === question.correctIndex) {
                    cardStyle = { ...styles.optionCard, ...styles.optionCorrect };
                  } else if (isSelected) {
                    cardStyle = { ...styles.optionCard, ...styles.optionWrong };
                  }
                } else if (isSelected) {
                  cardStyle = { ...styles.optionCard, ...styles.optionSelected };
                }

                return (
                  <Pressable
                    key={idx}
                    disabled={checked}
                    onPress={() => setSelectedIndex(idx)}
                    style={cardStyle}
                  >
                    <View style={styles.optionIndexBadge}>
                      <Text style={styles.optionIndexText}>
                        {String.fromCharCode(65 + idx)}
                      </Text>
                    </View>
                    <Text style={styles.optionText}>{opt}</Text>
                  </Pressable>
                );
              })}
            </Animated.View>

            {checked && (
              <View
                style={[
                  styles.feedbackBox,
                  isCorrect ? styles.feedbackCorrect : styles.feedbackWrong,
                ]}
              >
                <Text style={styles.feedbackTitle}>
                  {isCorrect ? '✅ Resposta Certa!' : '❌ Ops! Quase lá!'}
                </Text>
                <Text style={styles.feedbackBody}>{question.explanation}</Text>
              </View>
            )}
          </ScrollView>
        )}

        {!finished && (
          <View style={styles.footer}>
            {!checked ? (
              <Pressable
                disabled={selectedIndex === null}
                onPress={handleCheck}
                style={[
                  styles.actionBtn,
                  selectedIndex === null && styles.actionBtnDisabled,
                ]}
              >
                <Text style={styles.actionBtnText}>VERIFICAR RESPOSTA</Text>
              </Pressable>
            ) : (
              <Pressable
                onPress={handleNext}
                style={[
                  styles.actionBtn,
                  { backgroundColor: isCorrect ? '#22C55E' : '#EF4444' },
                ]}
              >
                <Text style={styles.actionBtnText}>
                  {lives <= 0 && !isCorrect
                    ? 'SEM VIDAS — VOLTAR À LOJA'
                    : currentIndex + 1 < lesson.questions.length
                    ? 'PRÓXIMA QUESTÃO →'
                    : 'VER RESULTADO 🏆'}
                </Text>
              </Pressable>
            )}
          </View>
        )}
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 14,
    gap: 12,
    maxWidth: 520,
    width: '100%',
    alignSelf: 'center',
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#E2E8F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeBtnText: {
    fontSize: 16,
    fontWeight: '900',
    color: '#334155',
  },
  progressTrack: {
    flex: 1,
    height: 16,
    backgroundColor: '#E2E8F0',
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#0F172A',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#22C55E',
  },
  livesBadge: {
    backgroundColor: '#FEE2E2',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: '#0F172A',
  },
  livesText: {
    fontWeight: '900',
    color: '#DC2626',
    fontSize: 14,
  },
  quizContent: {
    paddingHorizontal: 20,
    paddingBottom: 24,
    maxWidth: 520,
    width: '100%',
    alignSelf: 'center',
  },
  typeTag: {
    alignSelf: 'flex-start',
    backgroundColor: '#E0F2FE',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#0F172A',
    marginBottom: 12,
  },
  typeTagText: {
    fontWeight: '900',
    fontSize: 11,
    color: '#0369A1',
  },
  promptText: {
    fontSize: 21,
    fontWeight: '900',
    color: '#0F172A',
    lineHeight: 28,
    marginBottom: 20,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 3,
    borderColor: '#CBD5E1',
    borderRadius: 16,
    padding: 14,
    gap: 12,
  },
  optionSelected: {
    borderColor: '#0284C7',
    backgroundColor: '#E0F2FE',
  },
  optionCorrect: {
    borderColor: '#16A34A',
    backgroundColor: '#DCFCE7',
  },
  optionWrong: {
    borderColor: '#DC2626',
    backgroundColor: '#FEE2E2',
  },
  optionIndexBadge: {
    width: 30,
    height: 30,
    borderRadius: 8,
    backgroundColor: '#F1F5F9',
    borderWidth: 2,
    borderColor: '#0F172A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionIndexText: {
    fontWeight: '900',
    color: '#0F172A',
  },
  optionText: {
    flex: 1,
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
  },
  feedbackBox: {
    marginTop: 18,
    padding: 16,
    borderRadius: 16,
    borderWidth: 3,
    borderColor: '#0F172A',
  },
  feedbackCorrect: {
    backgroundColor: '#DCFCE7',
  },
  feedbackWrong: {
    backgroundColor: '#FEE2E2',
  },
  feedbackTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: '#0F172A',
    marginBottom: 4,
  },
  feedbackBody: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E293B',
    lineHeight: 20,
  },
  footer: {
    padding: 18,
    borderTopWidth: 2,
    borderTopColor: '#E2E8F0',
    backgroundColor: '#FFFFFF',
    maxWidth: 520,
    width: '100%',
    alignSelf: 'center',
  },
  actionBtn: {
    backgroundColor: '#0284C7',
    borderWidth: 3,
    borderColor: '#0F172A',
    borderRadius: 16,
    paddingVertical: 15,
    alignItems: 'center',
  },
  actionBtnDisabled: {
    backgroundColor: '#94A3B8',
  },
  actionBtnText: {
    color: '#FFFFFF',
    fontWeight: '900',
    fontSize: 15,
    letterSpacing: 0.4,
  },
  resultContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    maxWidth: 480,
    width: '100%',
    alignSelf: 'center',
  },
  resultTitle: {
    fontSize: 30,
    fontWeight: '900',
    color: '#0F172A',
    marginTop: 14,
  },
  resultSubtitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#475569',
    marginBottom: 24,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
    width: '100%',
    marginBottom: 28,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderWidth: 3,
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 10,
    fontWeight: '900',
    color: '#64748B',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 20,
    fontWeight: '900',
  },
  finishButton: {
    width: '100%',
    backgroundColor: '#22C55E',
    borderWidth: 3,
    borderColor: '#0F172A',
    borderRadius: 18,
    paddingVertical: 16,
    alignItems: 'center',
  },
  finishButtonText: {
    color: '#FFFFFF',
    fontWeight: '900',
    fontSize: 16,
  },
});