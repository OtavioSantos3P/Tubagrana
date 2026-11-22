import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { MapNode } from '../types';
import { SharkMascot } from './SharkMascot';

interface QuizAndResultModalProps {
  node: MapNode | null;
  visible: boolean;
  onClose: () => void;
  onFinishReward: (node: MapNode, earnedCoins: number, earnedXp: number) => void;
}

/**
 * Telas 3 e 4 do wireframe:
 * - Tela 3 ("Quiz Financeiro"): Pergunta grande + opções com caixas de seleção + mascote tubarão
 * - Tela 4 ("Resultado do Quiz"): "Mandou bem!" com confetes, mascote comemorando e "+10 TubaCoins"
 */
export function QuizAndResultModal({
  node,
  visible,
  onClose,
  onFinishReward,
}: QuizAndResultModalProps) {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isChecked, setIsChecked] = useState(false);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [showResultScreen, setShowResultScreen] = useState(false);

  if (!node) return null;

  const currentQuestion = node.questions[questionIndex];
  const isCorrect = selectedOption === currentQuestion.correctIndex;

  const resetState = () => {
    setQuestionIndex(0);
    setSelectedOption(null);
    setIsChecked(false);
    setCorrectAnswers(0);
    setShowResultScreen(false);
  };

  const handleClose = () => {
    resetState();
    onClose();
  };

  const handleVerify = () => {
    if (selectedOption === null) return;
    setIsChecked(true);
    if (selectedOption === currentQuestion.correctIndex) {
      setCorrectAnswers((prev) => prev + 1);
    }
  };

  const handleContinue = () => {
    if (questionIndex + 1 < node.questions.length) {
      setQuestionIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsChecked(false);
    } else {
      setShowResultScreen(true);
    }
  };

  const handleCollectCoins = () => {
    const earnedCoins = node.coinsReward;
    const earnedXp = node.xpReward;
    resetState();
    onFinishReward(node, earnedCoins, earnedXp);
  };

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet">
      <SafeAreaView style={styles.safeArea}>
        {!showResultScreen ? (
          /* TELA 3: QUIZ FINANCEIRO */
          <View style={styles.container}>
            <View style={styles.topHeader}>
              <TouchableOpacity onPress={handleClose} style={styles.closeBtn}>
                <Text style={styles.closeBtnText}>✕</Text>
              </TouchableOpacity>
              <Text style={styles.headerTitle}>Quiz Financeiro</Text>
              <Text style={styles.counterBadge}>
                {questionIndex + 1}/{node.questions.length}
              </Text>
            </View>

            <View style={styles.quizCard}>
              <Text style={styles.questionText}>{currentQuestion.question}</Text>

              <View style={styles.optionsGroup}>
                {currentQuestion.options.map((opt, idx) => {
                  const isSelected = selectedOption === idx;
                  let cardBg = '#FFFFFF';
                  let borderCol = '#0F172A';

                  if (isChecked) {
                    if (idx === currentQuestion.correctIndex) {
                      cardBg = '#DCFCE7';
                      borderCol = '#16A34A';
                    } else if (isSelected) {
                      cardBg = '#FEE2E2';
                      borderCol = '#DC2626';
                    }
                  } else if (isSelected) {
                    cardBg = '#E0F2FE';
                    borderCol = '#0284C7';
                  }

                  return (
                    <TouchableOpacity
                      key={idx}
                      disabled={isChecked}
                      onPress={() => setSelectedOption(idx)}
                      style={[
                        styles.optionRow,
                        { backgroundColor: cardBg, borderColor: borderCol },
                      ]}
                    >
                      <View
                        style={[
                          styles.checkboxSquare,
                          isSelected && styles.checkboxChecked,
                        ]}
                      >
                        {isSelected && <Text style={styles.checkMark}>✓</Text>}
                      </View>
                      <Text style={styles.optionLabel}>{opt}</Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              {isChecked && (
                <View style={styles.explanationBox}>
                  <Text style={styles.explanationTitle}>
                    {isCorrect ? 'Boa! Resposta certa:' : 'Fica ligado na dica:'}
                  </Text>
                  <Text style={styles.explanationText}>{currentQuestion.explanation}</Text>
                </View>
              )}
            </View>

            <View style={styles.mascotFooter}>
              <SharkMascot
                mood={isChecked && isCorrect ? 'celebrate' : 'teach'}
                size="sm"
              />
              <TouchableOpacity
                disabled={selectedOption === null}
                onPress={isChecked ? handleContinue : handleVerify}
                style={[
                  styles.primaryBtn,
                  selectedOption === null && styles.disabledBtn,
                ]}
              >
                <Text style={styles.primaryBtnText}>
                  {!isChecked
                    ? 'Responder'
                    : questionIndex + 1 < node.questions.length
                    ? 'Próxima'
                    : 'Ver Resultado'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          /* TELA 4: RESULTADO DO QUIZ ("Mandou bem!" + "+10 TubaCoins") */
          <View style={styles.resultContainer}>
            <Text style={styles.resultHeaderLabel}>Resultado do Quiz</Text>

            <View style={styles.resultCard}>
              <Text style={styles.confettiRow}>🎊 ✨ 🎉 ✨ 🎊</Text>
              <Text style={styles.mandouBemTitle}>Mandou bem!</Text>
              <Text style={styles.scoreSummary}>
                Você acertou {correctAnswers} de {node.questions.length} perguntas!
              </Text>

              <View style={styles.celebrationMascot}>
                <SharkMascot mood="celebrate" size="lg" />
              </View>

              <View style={styles.coinRewardPill}>
                <Text style={styles.coinRewardText}>
                  +{node.coinsReward} TubaCoins 🪙
                </Text>
              </View>
              <Text style={styles.xpSubReward}>+{node.xpReward} XP de experiência</Text>

              <TouchableOpacity
                style={styles.collectButton}
                onPress={handleCollectCoins}
              >
                <Text style={styles.collectButtonText}>Continuar no Mapa</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F0F9FF',
  },
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'space-between',
    maxWidth: 480,
    width: '100%',
    alignSelf: 'center',
  },
  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#0F172A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeBtnText: {
    fontWeight: '900',
    fontSize: 16,
    color: '#0F172A',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: '#0F172A',
  },
  counterBadge: {
    backgroundColor: '#BAE6FD',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#0F172A',
    fontWeight: '800',
    color: '#0F172A',
  },
  quizCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 3,
    borderColor: '#0F172A',
    padding: 20,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.15,
    shadowRadius: 0,
    elevation: 4,
  },
  questionText: {
    fontSize: 22,
    fontWeight: '900',
    color: '#0F172A',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 28,
  },
  optionsGroup: {
    gap: 12,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 14,
    borderWidth: 2.5,
    gap: 12,
  },
  checkboxSquare: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2.5,
    borderColor: '#0F172A',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: '#38BDF8',
  },
  checkMark: {
    color: '#0F172A',
    fontWeight: '900',
    fontSize: 14,
  },
  optionLabel: {
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
  },
  explanationBox: {
    marginTop: 16,
    backgroundColor: '#FEF9C3',
    borderWidth: 2,
    borderColor: '#0F172A',
    borderRadius: 14,
    padding: 12,
  },
  explanationTitle: {
    fontWeight: '900',
    fontSize: 14,
    color: '#0F172A',
    marginBottom: 2,
  },
  explanationText: {
    fontSize: 13,
    color: '#1E293B',
    fontWeight: '600',
  },
  mascotFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 14,
  },
  primaryBtn: {
    flex: 1,
    backgroundColor: '#38BDF8',
    borderWidth: 3,
    borderColor: '#0F172A',
    borderRadius: 999,
    paddingVertical: 15,
    alignItems: 'center',
  },
  disabledBtn: {
    backgroundColor: '#CBD5E1',
  },
  primaryBtnText: {
    color: '#0F172A',
    fontWeight: '900',
    fontSize: 18,
  },
  resultContainer: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    maxWidth: 480,
    width: '100%',
    alignSelf: 'center',
  },
  resultHeaderLabel: {
    fontSize: 18,
    fontWeight: '800',
    color: '#475569',
    marginBottom: 12,
  },
  resultCard: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 28,
    borderWidth: 3,
    borderColor: '#0F172A',
    padding: 26,
    alignItems: 'center',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.18,
    shadowRadius: 0,
    elevation: 5,
  },
  confettiRow: {
    fontSize: 24,
    marginBottom: 6,
  },
  mandouBemTitle: {
    fontSize: 32,
    fontWeight: '900',
    color: '#0F172A',
  },
  scoreSummary: {
    fontSize: 14,
    fontWeight: '700',
    color: '#475569',
    marginTop: 4,
    marginBottom: 18,
  },
  celebrationMascot: {
    marginVertical: 12,
  },
  coinRewardPill: {
    backgroundColor: '#FEF08A',
    borderWidth: 2.5,
    borderColor: '#0F172A',
    borderRadius: 999,
    paddingHorizontal: 22,
    paddingVertical: 10,
    marginTop: 14,
  },
  coinRewardText: {
    fontSize: 22,
    fontWeight: '900',
    color: '#0F172A',
  },
  xpSubReward: {
    fontSize: 14,
    fontWeight: '800',
    color: '#0284C7',
    marginTop: 6,
    marginBottom: 20,
  },
  collectButton: {
    width: '100%',
    backgroundColor: '#4ADE80',
    borderWidth: 3,
    borderColor: '#0F172A',
    borderRadius: 999,
    paddingVertical: 14,
    alignItems: 'center',
  },
  collectButtonText: {
    fontSize: 17,
    fontWeight: '900',
    color: '#0F172A',
  },
});
