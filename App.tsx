import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  Animated,
  Alert,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { UNITS, INITIAL_CHALLENGES, ACHIEVEMENTS, LEAGUE_PLAYERS } from './src/data/curriculum';
import { Lesson, DailyChallenge } from './src/types';
import { OnboardingScreen } from './src/components/OnboardingScreen';
import { SharkMascot } from './src/components/SharkMascot';
import { QuizModal } from './src/components/QuizModal';

type TabKey = 'trilha' | 'desafios' | 'loja' | 'liga' | 'perfil';

export default function App() {
  const [started, setStarted] = useState(false);
  const [activeTab, setActiveTab] = useState<TabKey>('trilha');

  // Estado gamificado do usuário
  const [xp, setXp] = useState(120);
  const [coins, setCoins] = useState(150);
  const [lives, setLives] = useState(5);
  const [streak, setStreak] = useState(4);
  const [freezeCount, setFreezeCount] = useState(1);
  const [doubleXpActive, setDoubleXpActive] = useState(false);

  // Progresso das lições e desafios
  const [completedIds, setCompletedIds] = useState<string[]>(['u1-l1']);
  const [claimedChests, setClaimedChests] = useState<string[]>([]);
  const [challenges, setChallenges] = useState<DailyChallenge[]>(INITIAL_CHALLENGES);

  // Modal de Quiz
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [quizVisible, setQuizVisible] = useState(false);

  // Animação de pulso no nó atual da trilha
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.09, duration: 850, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 850, useNativeDriver: true }),
      ])
    );
    pulse.start();
    return () => pulse.stop();
  }, [pulseAnim]);

  if (!started) {
    return <OnboardingScreen onStart={() => setStarted(true)} />;
  }

  // Lista plana de todas as lições para calcular desbloqueio progressivo
  const allLessons = UNITS.flatMap((u) => u.lessons);

  const isLessonUnlocked = (lessonId: string) => {
    const idx = allLessons.findIndex((l) => l.id === lessonId);
    if (idx <= 0) return true;
    const prevId = allLessons[idx - 1].id;
    return completedIds.includes(prevId);
  };

  const handleOpenLesson = (lesson: Lesson) => {
    if (!isLessonUnlocked(lesson.id)) {
      Alert.alert('Etapa Bloqueada 🔒', 'Conclua a lição anterior na trilha para liberar esta!');
      return;
    }
    if (lives <= 0) {
      Alert.alert(
        'Sem Vidas ❤️',
        'Suas vidas acabaram! Visite a Loja do Tuba para recarregar usando TubaCoins.',
        [{ text: 'Ir para Loja', onPress: () => setActiveTab('loja') }]
      );
      return;
    }
    setSelectedLesson(lesson);
    setQuizVisible(true);
  };

  const handleCompleteLesson = (xpEarned: number, coinsEarned: number) => {
    if (selectedLesson && !completedIds.includes(selectedLesson.id)) {
      setCompletedIds((prev) => [...prev, selectedLesson.id]);
    }
    setXp((prev) => prev + xpEarned);
    setCoins((prev) => prev + coinsEarned);
    setDoubleXpActive(false);
    setQuizVisible(false);
    setSelectedLesson(null);
  };

  const handleClaimChest = (unitId: string, unitCompleted: boolean) => {
    if (!unitCompleted) {
      Alert.alert('Baú Trancado 🧰', 'Complete todas as lições desta unidade para abrir o baú!');
      return;
    }
    if (claimedChests.includes(unitId)) {
      Alert.alert('Baú já resgatado!', 'Você já coletou as TubaCoins deste baú.');
      return;
    }
    setClaimedChests((prev) => [...prev, unitId]);
    setCoins((c) => c + 60);
    setXp((x) => x + 50);
    Alert.alert('Baú Aberto! 🎉', 'Você ganhou +60 TubaCoins e +50 XP!');
  };

  const handleToggleChallenge = (id: string) => {
    setChallenges((prev) =>
      prev.map((ch) => {
        if (ch.id !== id || ch.completed) return ch;
        setCoins((c) => c + ch.coinReward);
        setXp((x) => x + ch.xpReward);
        Alert.alert('Missão Concluída! 🎯', `Você ganhou +${ch.coinReward} TubaCoins e +${ch.xpReward} XP!`);
        return { ...ch, completed: true };
      })
    );
  };

  const handleBuyItem = (type: 'lives' | 'freeze' | 'doublexp', cost: number) => {
    if (coins < cost) {
      Alert.alert('Saldo Insuficiente 🪙', 'Complete mais lições ou desafios para juntar TubaCoins!');
      return;
    }
    if (type === 'lives') {
      if (lives >= 5) {
        Alert.alert('Vidas Cheias ❤️', 'Você já está com todas as 5 vidas!');
        return;
      }
      setCoins((c) => c - cost);
      setLives(5);
      Alert.alert('Vidas Recarregadas! ❤️', 'Suas 5 vidas estão prontas para novos desafios.');
    } else if (type === 'freeze') {
      setCoins((c) => c - cost);
      setFreezeCount((f) => f + 1);
      Alert.alert('Congelamento Adquirido ❄️', 'Sua ofensiva está protegida por mais 1 dia!');
    } else if (type === 'doublexp') {
      if (doubleXpActive) {
        Alert.alert('Bônus Já Ativo ⚡', 'Sua próxima lição já está com XP em dobro!');
        return;
      }
      setCoins((c) => c - cost);
      setDoubleXpActive(true);
      Alert.alert('Poção Ativada! ⚡', 'Sua próxima lição concluída renderá o DOBRO de XP!');
    }
  };

  // Ranking dinâmico incluindo o usuário
  const rankingList = [
    ...LEAGUE_PLAYERS,
    { id: 'user', name: 'Você (TubaAluno)', avatar: '🦈', xp, isUser: true },
  ].sort((a, b) => b.xp - a.xp);

  const level = Math.floor(xp / 100) + 1;

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* HUD Superior Fixo */}
      <View style={styles.hudBar}>
        <View style={styles.hudChip}>
          <Text style={styles.hudText}>🔥 {streak}d</Text>
        </View>
        <View style={styles.hudChip}>
          <Text style={styles.hudText}>🪙 {coins}</Text>
        </View>
        <View style={styles.hudChip}>
          <Text style={styles.hudText}>⚡ {xp} XP</Text>
        </View>
        <View style={[styles.hudChip, { backgroundColor: '#FEE2E2' }]}>
          <Text style={[styles.hudText, { color: '#DC2626' }]}>❤️ {lives}/5</Text>
        </View>
      </View>

      {/* Conteúdo das Abas */}
      <ScrollView contentContainerStyle={styles.scrollBody}>
        {activeTab === 'trilha' && (
          <View style={styles.sectionContainer}>
            <SharkMascot
              mood="teach"
              size="sm"
              speech={
                doubleXpActive
                  ? '⚡ Bônus 2x XP ativo! Clique na próxima lição!'
                  : 'Clique na etapa pulsante para continuar sua trilha!'
              }
            />

            {UNITS.map((unit) => {
              const unitCompleted = unit.lessons.every((l) => completedIds.includes(l.id));
              return (
                <View key={unit.id} style={styles.unitBlock}>
                  <View style={[styles.unitBanner, { backgroundColor: unit.color }]}>
                    <Text style={styles.unitTag}>UNIDADE</Text>
                    <Text style={styles.unitTitle}>{unit.title}</Text>
                    <Text style={styles.unitDesc}>{unit.description}</Text>
                  </View>

                  <View style={styles.nodesColumn}>
                    {unit.lessons.map((lesson, idx) => {
                      const done = completedIds.includes(lesson.id);
                      const unlocked = isLessonUnlocked(lesson.id);
                      const isCurrent = unlocked && !done;
                      // Efeito zig-zag estilo Duolingo
                      const offsetX = idx % 2 === 0 ? -36 : 36;

                      return (
                        <View
                          key={lesson.id}
                          style={[styles.nodeWrapper, { transform: [{ translateX: offsetX }] }]}
                        >
                          <Animated.View
                            style={isCurrent ? { transform: [{ scale: pulseAnim }] } : undefined}
                          >
                            <Pressable
                              onPress={() => handleOpenLesson(lesson)}
                              style={[
                                styles.lessonCircle,
                                done
                                  ? styles.nodeDone
                                  : isCurrent
                                  ? styles.nodeCurrent
                                  : styles.nodeLocked,
                              ]}
                            >
                              <Text style={styles.nodeIcon}>
                                {done ? '✅' : isCurrent ? lesson.icon : '🔒'}
                              </Text>
                            </Pressable>
                          </Animated.View>
                          <View style={styles.nodeLabelPill}>
                            <Text style={styles.nodeLabelText}>{lesson.title}</Text>
                          </View>
                        </View>
                      );
                    })}

                    {/* Baú da Unidade */}
                    <Pressable
                      onPress={() => handleClaimChest(unit.id, unitCompleted)}
                      style={[
                        styles.chestCard,
                        claimedChests.includes(unit.id) && { opacity: 0.6 },
                      ]}
                    >
                      <Text style={styles.chestIcon}>
                        {claimedChests.includes(unit.id) ? '📭' : '🧰'}
                      </Text>
                      <View>
                        <Text style={styles.chestTitle}>Baú da Unidade</Text>
                        <Text style={styles.chestSub}>
                          {claimedChests.includes(unit.id)
                            ? 'Recompensa já coletada'
                            : unitCompleted
                            ? 'Toque para abrir (+60 🪙)'
                            : 'Complete as lições acima'}
                        </Text>
                      </View>
                    </Pressable>
                  </View>
                </View>
              );
            })}
          </View>
        )}

        {activeTab === 'desafios' && (
          <View style={styles.sectionContainer}>
            <Text style={styles.pageTitle}>🎯 Desafios da Semana</Text>
            <Text style={styles.pageSub}>
              Marque as missões práticas que você já cumpriu na vida real para ganhar moedas:
            </Text>

            {challenges.map((ch) => (
              <Pressable
                key={ch.id}
                onPress={() => handleToggleChallenge(ch.id)}
                style={[styles.cardBox, ch.completed && styles.cardCompleted]}
              >
                <View style={styles.rowBetween}>
                  <Text style={styles.cardTitle}>{ch.title}</Text>
                  <Text style={styles.checkEmoji}>{ch.completed ? '✅' : '⬜'}</Text>
                </View>
                <Text style={styles.cardDesc}>{ch.description}</Text>
                <View style={styles.rewardTag}>
                  <Text style={styles.rewardTagText}>
                    +{ch.coinReward} 🪙  |  +{ch.xpReward} XP
                  </Text>
                </View>
              </Pressable>
            ))}
          </View>
        )}

        {activeTab === 'loja' && (
          <View style={styles.sectionContainer}>
            <SharkMascot
              mood="cool"
              size="sm"
              speech="Invista suas TubaCoins com sabedoria!"
            />
            <Text style={styles.pageTitle}>🛒 Loja do Tuba</Text>

            <View style={styles.cardBox}>
              <Text style={styles.cardTitle}>❤️ Recarga Total de Vidas</Text>
              <Text style={styles.cardDesc}>Restaura imediatamente seus 5 corações.</Text>
              <Pressable
                style={styles.buyBtn}
                onPress={() => handleBuyItem('lives', 80)}
              >
                <Text style={styles.buyBtnText}>COMPRAR POR 80 🪙</Text>
              </Pressable>
            </View>

            <View style={styles.cardBox}>
              <Text style={styles.cardTitle}>❄️ Congelamento de Ofensiva ({freezeCount}x)</Text>
              <Text style={styles.cardDesc}>
                Protege sua sequência de dias se você esquecer de estudar.
              </Text>
              <Pressable
                style={styles.buyBtn}
                onPress={() => handleBuyItem('freeze', 100)}
              >
                <Text style={styles.buyBtnText}>COMPRAR POR 100 🪙</Text>
              </Pressable>
            </View>

            <View style={styles.cardBox}>
              <Text style={styles.cardTitle}>⚡ Poção de XP em Dobro</Text>
              <Text style={styles.cardDesc}>
                Multiplica por 2 o XP da sua próxima lição concluída.
              </Text>
              <Pressable
                style={[styles.buyBtn, doubleXpActive && { backgroundColor: '#16A34A' }]}
                onPress={() => handleBuyItem('doublexp', 70)}
              >
                <Text style={styles.buyBtnText}>
                  {doubleXpActive ? 'ATIVO PARA PRÓXIMA LIÇÃO ⚡' : 'COMPRAR POR 70 🪙'}
                </Text>
              </Pressable>
            </View>
          </View>
        )}

        {activeTab === 'liga' && (
          <View style={styles.sectionContainer}>
            <Text style={styles.pageTitle}>🏆 Liga Tubarão — Divisão Ouro</Text>
            <Text style={styles.pageSub}>
              Os 3 primeiros sobem de divisão no domingo!
            </Text>

            {rankingList.map((player, index) => (
              <View
                key={player.id}
                style={[
                  styles.rankRow,
                  player.isUser && styles.rankRowUser,
                ]}
              >
                <Text style={styles.rankPos}>#{index + 1}</Text>
                <Text style={styles.rankAvatar}>{player.avatar}</Text>
                <Text style={styles.rankName}>{player.name}</Text>
                <Text style={styles.rankXp}>{player.xp} XP</Text>
              </View>
            ))}
          </View>
        )}

        {activeTab === 'perfil' && (
          <View style={styles.sectionContainer}>
            <SharkMascot mood="celebrate" size="md" speech={`Nível ${level} — Tubarão Investidor!`} />

            <View style={styles.profileStatsGrid}>
              <View style={styles.profileStat}>
                <Text style={styles.profileStatVal}>Nível {level}</Text>
                <Text style={styles.profileStatLbl}>PATENTE</Text>
              </View>
              <View style={styles.profileStat}>
                <Text style={styles.profileStatVal}>{completedIds.length}/{allLessons.length}</Text>
                <Text style={styles.profileStatLbl}>LIÇÕES</Text>
              </View>
              <View style={styles.profileStat}>
                <Text style={styles.profileStatVal}>{streak} dias</Text>
                <Text style={styles.profileStatLbl}>OFENSIVA</Text>
              </View>
            </View>

            <Text style={styles.pageTitle}>🏅 Conquistas</Text>
            {ACHIEVEMENTS.map((ach) => {
              const unlocked = xp >= ach.requiredXp;
              return (
                <View
                  key={ach.id}
                  style={[styles.cardBox, !unlocked && { opacity: 0.5 }]}
                >
                  <Text style={styles.cardTitle}>
                    {unlocked ? ach.icon : '🔒'} {ach.title}
                  </Text>
                  <Text style={styles.cardDesc}>{ach.description}</Text>
                </View>
              );
            })}
          </View>
        )}
      </ScrollView>

      {/* Barra de Navegação Inferior */}
      <View style={styles.bottomNav}>
        {(
          [
            { key: 'trilha', label: 'Trilha', icon: '🗺️' },
            { key: 'desafios', label: 'Desafios', icon: '🎯' },
            { key: 'loja', label: 'Loja', icon: '🛒' },
            { key: 'liga', label: 'Liga', icon: '🏆' },
            { key: 'perfil', label: 'Perfil', icon: '🦈' },
          ] as { key: TabKey; label: string; icon: string }[]
        ).map((tab) => {
          const active = activeTab === tab.key;
          return (
            <Pressable
              key={tab.key}
              onPress={() => setActiveTab(tab.key)}
              style={[styles.navItem, active && styles.navItemActive]}
            >
              <Text style={styles.navIcon}>{tab.icon}</Text>
              <Text style={[styles.navLabel, active && styles.navLabelActive]}>
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <QuizModal
        visible={quizVisible}
        lesson={selectedLesson}
        lives={lives}
        doubleXpActive={doubleXpActive}
        onLoseLife={() => setLives((l) => Math.max(0, l - 1))}
        onComplete={handleCompleteLesson}
        onClose={() => setQuizVisible(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F0F9FF',
  },
  hudBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 10,
    paddingHorizontal: 10,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 3,
    borderBottomColor: '#0F172A',
  },
  hudChip: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#0F172A',
  },
  hudText: {
    fontWeight: '900',
    fontSize: 13,
    color: '#0F172A',
  },
  scrollBody: {
    paddingBottom: 30,
  },
  sectionContainer: {
    maxWidth: 480,
    width: '100%',
    alignSelf: 'center',
    padding: 18,
    gap: 14,
  },
  unitBlock: {
    marginTop: 8,
  },
  unitBanner: {
    borderRadius: 20,
    borderWidth: 3,
    borderColor: '#0F172A',
    padding: 16,
    marginBottom: 22,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 0,
    elevation: 4,
  },
  unitTag: {
    color: '#E0F2FE',
    fontWeight: '900',
    fontSize: 11,
    letterSpacing: 1,
  },
  unitTitle: {
    color: '#FFFFFF',
    fontWeight: '900',
    fontSize: 20,
    marginTop: 2,
  },
  unitDesc: {
    color: '#F8FAFC',
    fontWeight: '600',
    fontSize: 13,
    marginTop: 4,
  },
  nodesColumn: {
    alignItems: 'center',
    gap: 20,
  },
  nodeWrapper: {
    alignItems: 'center',
  },
  lessonCircle: {
    width: 78,
    height: 78,
    borderRadius: 39,
    borderWidth: 3.5,
    borderColor: '#0F172A',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.25,
    shadowRadius: 0,
    elevation: 5,
  },
  nodeDone: {
    backgroundColor: '#22C55E',
  },
  nodeCurrent: {
    backgroundColor: '#FACC15',
  },
  nodeLocked: {
    backgroundColor: '#CBD5E1',
  },
  nodeIcon: {
    fontSize: 30,
  },
  nodeLabelPill: {
    marginTop: 6,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#0F172A',
  },
  nodeLabelText: {
    fontWeight: '800',
    fontSize: 12,
    color: '#0F172A',
  },
  chestCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF9C3',
    borderWidth: 3,
    borderColor: '#0F172A',
    borderRadius: 18,
    padding: 14,
    gap: 12,
    width: '90%',
    marginTop: 6,
  },
  chestIcon: {
    fontSize: 32,
  },
  chestTitle: {
    fontWeight: '900',
    fontSize: 15,
    color: '#0F172A',
  },
  chestSub: {
    fontWeight: '700',
    fontSize: 12,
    color: '#713F12',
  },
  pageTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: '#0F172A',
  },
  pageSub: {
    fontSize: 14,
    fontWeight: '600',
    color: '#475569',
    marginTop: -6,
  },
  cardBox: {
    backgroundColor: '#FFFFFF',
    borderWidth: 3,
    borderColor: '#0F172A',
    borderRadius: 18,
    padding: 16,
    gap: 8,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.14,
    shadowRadius: 0,
    elevation: 3,
  },
  cardCompleted: {
    backgroundColor: '#DCFCE7',
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: '#0F172A',
    flex: 1,
  },
  checkEmoji: {
    fontSize: 20,
  },
  cardDesc: {
    fontSize: 13,
    fontWeight: '600',
    color: '#334155',
    lineHeight: 19,
  },
  rewardTag: {
    alignSelf: 'flex-start',
    backgroundColor: '#FEF08A',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#0F172A',
  },
  rewardTagText: {
    fontWeight: '900',
    fontSize: 12,
    color: '#0F172A',
  },
  buyBtn: {
    marginTop: 4,
    backgroundColor: '#0284C7',
    borderWidth: 2.5,
    borderColor: '#0F172A',
    borderRadius: 12,
    paddingVertical: 11,
    alignItems: 'center',
  },
  buyBtnText: {
    color: '#FFFFFF',
    fontWeight: '900',
    fontSize: 13,
  },
  rankRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 2.5,
    borderColor: '#0F172A',
    borderRadius: 16,
    padding: 14,
    gap: 12,
  },
  rankRowUser: {
    backgroundColor: '#BAE6FD',
    borderWidth: 3,
  },
  rankPos: {
    fontWeight: '900',
    fontSize: 16,
    width: 32,
    color: '#0F172A',
  },
  rankAvatar: {
    fontSize: 24,
  },
  rankName: {
    flex: 1,
    fontWeight: '800',
    fontSize: 15,
    color: '#0F172A',
  },
  rankXp: {
    fontWeight: '900',
    fontSize: 14,
    color: '#0284C7',
  },
  profileStatsGrid: {
    flexDirection: 'row',
    gap: 10,
  },
  profileStat: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderWidth: 3,
    borderColor: '#0F172A',
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
  },
  profileStatVal: {
    fontSize: 17,
    fontWeight: '900',
    color: '#0284C7',
  },
  profileStatLbl: {
    fontSize: 10,
    fontWeight: '900',
    color: '#64748B',
    marginTop: 2,
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 3,
    borderTopColor: '#0F172A',
    paddingVertical: 8,
    paddingHorizontal: 6,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 4,
    borderRadius: 12,
  },
  navItemActive: {
    backgroundColor: '#E0F2FE',
    borderWidth: 2,
    borderColor: '#0F172A',
  },
  navIcon: {
    fontSize: 20,
  },
  navLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#64748B',
    marginTop: 2,
  },
  navLabelActive: {
    color: '#0F172A',
    fontWeight: '900',
  },
});