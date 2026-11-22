import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { Lesson } from '../types';

interface QuizModalProps {
  lesson: Lesson | null;
  visible: boolean;
  onClose: () => void;
  onComplete: (lesson: Lesson, score: number) => void;
}

export function QuizModal({ lesson, visible, onClose, onComplete }: QuizModalProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);

  if (!lesson) return null;

  const question = lesson.questions[currentIndex];
  const isCorrect = selectedOption === question.correctIndex;
  const progressPercent = ((currentIndex + (isAnswered ? 1 : 0)) / lesson.questions.length) * 100;

  const handleConfirm = () => {
    if (selectedOption === null) return;
    setIsAnswered(true);
    if (selectedOption === question.correctIndex) {
      setCorrectCount((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < lesson.questions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      const finalScore = correctCount + (isCorrect ? 0 : 0);
      setCurrentIndex(0);
      setSelectedOption(null);
      setIsAnswered(false);
      setCorrectCount(0);
      onComplete(lesson, finalScore);
    }
  };

  const handleDismiss = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setCorrectCount(0);
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet">
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          {/* Top Progress */}
          <View style={styles.topRow}>
            <TouchableOpacity onPress={handleDismiss} style={styles.closeBtn}>
              <Text style={styles.closeText}>✕</Text>
            </TouchableOpacity>
            <View style={styles.progressTrack}>
              <View style={[styles.progressFill, { width: `${progressPercent}%` }]} />
            </View>
            <Text style={styles.stepText}>
              {currentIndex + 1}/{lesson.questions.length}
            </Text>
          </View>

          {/* Mascot Prompt */}
          <View style={styles.mascotBox}>
            <Text style={styles.mascotEmoji}>🦈</Text>
            <View style={styles.speechBubble}>
              <Text style={styles.lessonTag}>{lesson.title}</Text>
              <Text style={styles.questionText}>{question.question}</Text>
            </View>
          </View>

          {/* Options */}
          <View style={styles.optionsList}>
            {question.options.map((option, idx) => {
              const selected = selectedOption === idx;
              let borderColor = '#334155';
              let bgColor = '#1E293B';

              if (isAnswered) {
                if (idx === question.correctIndex) {
                  borderColor = '#10B981';
                  bgColor = 'rgba(16, 185, 129, 0.18)';
                } else if (selected) {
                  borderColor = '#EF4444';
                  bgColor = 'rgba(239, 68, 68, 0.18)';
                }
              } else if (selected) {
                borderColor = '#38BDF8';
                bgColor = 'rgba(56, 189, 248, 0.16)';
              }

              return (
                <TouchableOpacity
                  key={idx}
                  disabled={isAnswered}
                  onPress={() => setSelectedOption(idx)}
                  style={[styles.optionCard, { borderColor, backgroundColor: bgColor }]}
                >
                  <Text style={styles.optionLetter}>{String.fromCharCode(65 + idx)}</Text>
                  <Text style={styles.optionText}>{option}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Feedback Drawer */}
          {isAnswered && (
            <View
              style={[
                styles.feedbackCard,
                { borderColor: isCorrect ? '#10B981' : '#F59E0B' },
              ]}
            >
              <Text style={styles.feedbackTitle}>
                {isCorrect ? '🎉 Mandou bem, Tubarão!' : '💡 Dica do Tuba:'}
              </Text>
              <Text style={styles.feedbackBody}>{question.explanation}</Text>
            </View>
          )}

          {/* Action Button */}
          <TouchableOpacity
            disabled={selectedOption === null}
            onPress={isAnswered ? handleNext : handleConfirm}
            style={[
              styles.actionButton,
              selectedOption === null && styles.disabledButton,
            ]}
          >
            <Text style={styles.actionButtonText}>
              {!isAnswered
                ? 'Verificar Resposta'
                : currentIndex + 1 < lesson.questions.length
                ? 'Próxima Pergunta'
                : `Concluir (+${lesson.xpReward} XP)`}
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'space-between',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  closeBtn: {
    padding: 6,
  },
  closeText: {
    color: '#94A3B8',
    fontSize: 20,
    fontWeight: '700',
  },
  progressTrack: {
    flex: 1,
    height: 10,
    backgroundColor: '#1E293B',
    borderRadius: 999,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#0EA5E9',
    borderRadius: 999,
  },
  stepText: {
    color: '#94A3B8',
    fontWeight: '700',
    fontSize: 13,
  },
  mascotBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginTop: 16,
  },
  mascotEmoji: {
    fontSize: 42,
    marginTop: 4,
  },
  speechBubble: {
    flex: 1,
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#334155',
  },
  lessonTag: {
    color: '#38BDF8',
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 6,
    textTransform: 'uppercase',
  },
  questionText: {
    color: '#F8FAFC',
    fontSize: 17,
    fontWeight: '600',
    lineHeight: 24,
  },
  optionsList: {
    gap: 12,
    marginVertical: 16,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 14,
    borderWidth: 2,
    gap: 12,
  },
  optionLetter: {
    color: '#38BDF8',
    fontWeight: '800',
    fontSize: 15,
    width: 24,
    textAlign: 'center',
  },
  optionText: {
    color: '#F1F5F9',
    fontSize: 15,
    fontWeight: '500',
    flex: 1,
  },
  feedbackCard: {
    backgroundColor: '#1E293B',
    padding: 14,
    borderRadius: 14,
    borderWidth: 1.5,
    marginBottom: 12,
  },
  feedbackTitle: {
    color: '#F8FAFC',
    fontWeight: '800',
    fontSize: 15,
    marginBottom: 4,
  },
  feedbackBody: {
    color: '#CBD5E1',
    fontSize: 13,
    lineHeight: 19,
  },
  actionButton: {
    backgroundColor: '#0EA5E9',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
  },
  disabledButton: {
    backgroundColor: '#334155',
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 16,
  },
});
