import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Platform,
} from 'react-native';
import {
  MAP_NODES,
  INITIAL_WEEKLY_TASKS,
  INITIAL_ACHIEVEMENTS,
  LEAGUE_MEMBERS,
} from './src/data/mockData';
import { MapNode, TabName, WeeklyTask } from './src/types';
import { OnboardingScreen } from './src/components/OnboardingScreen';
import { QuizAndResultModal } from './src/components/QuizAndResultModal';
import { SharkMascot } from './src/components/SharkMascot';

export default function App() {
  const [hasStarted, setHasStarted] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<TabName>('trilha');
  const [xp, setXp] = useState<number>(420);
  const [coins, setCoins] = useState<number>(150);
  const [streak] = useState<number>(5);
  const [completedNodes, setCompletedNodes] = useState<string[]>(['node-1']);
  const [activeNode, setActiveNode] = useState<MapNode | null>(null);
  const [weeklyTasks, setWeeklyTasks] = useState<WeeklyTask[]>(INITIAL_WEEKLY_TASKS);

  const level = Math.floor(xp / 100);
  const xpProgressInLevel = xp % 100;

  if (!hasStarted) {
    return <OnboardingScreen onStart={() => setHasStarted(true)} />;
  }

  const handleFinishQuizReward = (
    node: MapNode,
    earnedCoins: number,
    earnedXp: number
  ) => {
    setActiveNode(null);
    if (!completedNodes.includes(node.id)) {
      setCompletedNodes((prev) => [...prev, node.id]);
    }
    setCoins((prev) => prev + earnedCoins);
    setXp((prev) => prev + earnedXp);
  };

  const handleIncrementTask = (taskId: string) => {
    setWeeklyTasks((prev) =>
      prev.map((task) => {
        if (task.id !== taskId || task.current >= task.target) return task;
        const nextCurrent = task.current + 1;
        if (nextCurrent === task.target) {
          setCoins((c) => c + task.rewardCoins);
          setXp((x) => x + task.rewardXp);
        }
        return { ...task, current: nextCurrent };
      })
    );
  };

  const dynamicLeague = LEAGUE_MEMBERS.map((m) =>
    m.isUser ? { ...m, xp } : m
  ).sort((a, b) => b.xp - a.xp);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Top Status Bar estilo cartoon clean */}
      <View style={styles.topNav}>
        <TouchableOpacity
          style={styles.brandRow}
          onPress={() => setHasStarted(false)}
        >
          <Text style={styles.brandMiniLogo}>🦈 TubaGrana</Text>
        </TouchableOpacity>

        <View style={styles.badgesRow}>
          <View style={styles.pillBadge}>
            <Text style={styles.pillText}>🔥 {streak}</Text>
          </View>
          <View style={[styles.pillBadge, styles.coinBadge]}>
            <Text style={styles.pillText}>🪙 {coins}</Text>
          </View>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollBody}>
        {/* TELA 2: TRILHAS DE APRENDIZAGEM (MAP) */}
        {activeTab === 'trilha' && (
          <View style={styles.screenWrapper}>
            <Text style={styles.screenTitle}>Trilhas de Aprendizagem</Text>
            <Text style={styles.screenSubtitle}>
              Toque em uma etapa numerada no oceano para jogar o quiz!
            </Text>

            <View style={styles.oceanMapCard}>
              {/* Ondas decorativas */}
              <Text style={[styles.waveDeco, { top: 24, left: 22 }]}>〰️</Text>
              <Text style={[styles.waveDeco, { top: 140, right: 26 }]}>〰️</Text>
              <Text style={[styles.waveDeco, { bottom: 130, left: 28 }]}>〰️</Text>
              <Text style={[styles.waveDeco, { bottom: 30, right: 34 }]}>〰️</Text>

              {/* Nós numerados em trilha sinuosa */}
              {[...MAP_NODES].reverse().map((node, idx, arr) => {
                const isCompleted = completedNodes.includes(node.id);
                const isNext =
                  !isCompleted &&
                  (node.number === 1 ||
                    completedNodes.includes(`node-${node.number - 1}`));

                return (
                  <View
                    key={node.id}
                    style={[
                      styles.mapStepWrapper,
                      { transform: [{ translateX: node.offsetX }] },
                    ]}
                  >
                    {node.islandLabel && (
                      <View style={styles.islandTag}>
                        <Text style={styles.islandTagText}>🏝️ {node.islandLabel}</Text>
                      </View>
                    )}

                    <TouchableOpacity
                      style={[
                        styles.mapNodeCircle,
                        isCompleted && styles.mapNodeDone,
                        isNext && styles.mapNodeCurrent,
                      ]}
                      onPress={() => setActiveNode(node)}
                      activeOpacity={0.8}
                    >
                      <Text style={styles.mapNodeNumber}>{node.number}</Text>
                    </TouchableOpacity>

                    <View style={styles.nodeCaptionBox}>
                      <Text style={styles.nodeCaptionTitle}>{node.title}</Text>
                    </View>

                    {idx < arr.length - 1 && <View style={styles.pathConnector} />}
                  </View>
                );
              })}

              {/* Mascote observando o mapa na base */}
              <View style={styles.mapMascotFooter}>
                <SharkMascot mood="cool" size="sm" />
                <View style={styles.mapTipBubble}>
                  <Text style={styles.mapTipText}>
                    Clique no nó {Math.min(completedNodes.length + 1, 5)} para avançar!
                  </Text>
                </View>
              </View>
            </View>
          </View>
        )}

        {/* TELA 5: DESAFIOS SEMANAIS */}
        {activeTab === 'desafios' && (
          <View style={styles.screenWrapper}>
            <Text style={styles.screenTitle}>Desafios Semanais</Text>

            <View style={styles.sketchCard}>
              {weeklyTasks.map((task) => {
                const done = task.current >= task.target;
                return (
                  <TouchableOpacity
                    key={task.id}
                    style={styles.taskRow}
                    onPress={() => handleIncrementTask(task.id)}
                  >
                    <View
                      style={[styles.taskCheckbox, done && styles.taskCheckboxDone]}
                    >
                      {done && <Text style={styles.taskCheckIcon}>✓</Text>}
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text
                        style={[styles.taskTitle, done && styles.taskTitleDone]}
                      >
                        {task.title} ({task.current}/{task.target})
                      </Text>
                      <Text style={styles.taskRewardSub}>
                        Recompensa: +{task.rewardCoins} TubaCoins 🪙
                      </Text>
                    </View>
                  </TouchableOpacity>
                );
              })}

              <View style={styles.timerBanner}>
                <Text style={styles.clockIcon}>🕒</Text>
                <Text style={styles.timerText}>5 dias restantes</Text>
              </View>

              <View style={{ marginTop: 10 }}>
                <SharkMascot
                  mood="cool"
                  speech="Toque nas tarefas para registrar!"
                  size="sm"
                />
              </View>
            </View>
          </View>
        )}

        {/* TELA 6: CONQUISTAS */}
        {activeTab === 'conquistas' && (
          <View style={styles.screenWrapper}>
            <Text style={styles.screenTitle}>Conquistas</Text>

            <View style={styles.showcaseBoard}>
              <View style={styles.boardTopBar} />
              <View style={styles.medalsGrid}>
                {INITIAL_ACHIEVEMENTS.map((ach) => (
                  <View key={ach.id} style={styles.medalSlot}>
                    <View
                      style={[
                        styles.medalCircle,
                        !ach.unlocked && styles.medalLocked,
                      ]}
                    >
                      <Text style={styles.medalEmoji}>
                        {ach.unlocked ? ach.icon : '🔒'}
                      </Text>
                    </View>
                    <Text style={styles.medalTitle}>{ach.title}</Text>
                    <Text style={styles.medalPoints}>
                      ⭐ {ach.unlocked ? ach.points : '00'}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          </View>
        )}

        {/* TELA 7: PERFIL E PROGRESSO */}
        {activeTab === 'perfil' && (
          <View style={styles.screenWrapper}>
            <Text style={styles.screenTitle}>Perfil e Progresso</Text>

            <View style={styles.sketchCard}>
              <View style={{ alignItems: 'center', marginBottom: 16 }}>
                <SharkMascot mood="cool" size="md" />
              </View>

              {/* Barra de XP Nível */}
              <View style={styles.xpBarOuter}>
                <View
                  style={[styles.xpBarInner, { width: `${xpProgressInLevel}%` }]}
                />
              </View>
              <Text style={styles.profileStatBig}>XP nível {level}</Text>

              <View style={styles.profileDivider} />

              <View style={styles.profileRow}>
                <Text style={styles.profileRowLabel}>
                  Dias seguidos de ofensiva
                </Text>
                <Text style={styles.profileRowValue}>{streak} 🔥</Text>
              </View>

              <View style={styles.profileRow}>
                <Text style={styles.profileRowLabel}>TubaCoins acumuladas</Text>
                <Text style={styles.profileRowValue}>{coins} 🪙</Text>
              </View>
            </View>
          </View>
        )}

        {/* TELA 8: RANKING DA LIGA ("Liga Tubarão") */}
        {activeTab === 'liga' && (
          <View style={styles.screenWrapper}>
            <Text style={styles.screenTitle}>Ranking da Liga</Text>
            <Text style={styles.leagueHeader}>Liga Tubarão 🦈</Text>

            <View style={styles.sketchCard}>
              <View style={{ alignItems: 'center', marginBottom: 12 }}>
                <SharkMascot mood="cool" size="sm" />
              </View>

              {dynamicLeague.map((member, index) => (
                <View
                  key={member.id}
                  style={[
                    styles.leagueRow,
                    member.isUser && styles.leagueRowHighlight,
                  ]}
                >
                  <Text style={styles.rankNumber}>{index + 1}</Text>
                  <View style={styles.rankAvatar}>
                    <Text>🦈</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.rankName}>{member.name}</Text>
                    <Text style={styles.rankXp}>{member.xp} XP</Text>
                  </View>
                  <Text style={styles.trendIcon}>
                    {member.trend === 'up' ? '⬆️' : '➖'}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        )}
      </ScrollView>

      {/* Barra de Navegação Inferior (5 abas do wireframe) */}
      <View style={styles.bottomTabBar}>
        <TouchableOpacity
          style={styles.tabButton}
          onPress={() => setActiveTab('trilha')}
        >
          <Text style={styles.tabEmoji}>🗺️</Text>
          <Text style={[styles.tabText, activeTab === 'trilha' && styles.tabTextActive]}>
            Mapa
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabButton}
          onPress={() => setActiveTab('desafios')}
        >
          <Text style={styles.tabEmoji}>✅</Text>
          <Text style={[styles.tabText, activeTab === 'desafios' && styles.tabTextActive]}>
            Desafios
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabButton}
          onPress={() => setActiveTab('conquistas')}
        >
          <Text style={styles.tabEmoji}>🏅</Text>
          <Text
            style={[styles.tabText, activeTab === 'conquistas' && styles.tabTextActive]}
          >
            Conquistas
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabButton}
          onPress={() => setActiveTab('perfil')}
        >
          <Text style={styles.tabEmoji}>🦈</Text>
          <Text style={[styles.tabText, activeTab === 'perfil' && styles.tabTextActive]}>
            Perfil
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabButton}
          onPress={() => setActiveTab('liga')}
        >
          <Text style={styles.tabEmoji}>🏆</Text>
          <Text style={[styles.tabText, activeTab === 'liga' && styles.tabTextActive]}>
            Liga
          </Text>
        </TouchableOpacity>
      </View>

      <QuizAndResultModal
        node={activeNode}
        visible={activeNode !== null}
        onClose={() => setActiveNode(null)}
        onFinishReward={handleFinishQuizReward}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F0F9FF',
    ...(Platform.OS === 'web' ? { minHeight: '100vh' as any } : {}),
  },
  topNav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 3,
    borderBottomColor: '#0F172A',
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  brandMiniLogo: {
    fontSize: 19,
    fontWeight: '900',
    color: '#0F172A',
  },
  badgesRow: {
    flexDirection: 'row',
    gap: 8,
  },
  pillBadge: {
    backgroundColor: '#E0F2FE',
    borderWidth: 2,
    borderColor: '#0F172A',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  coinBadge: {
    backgroundColor: '#FEF08A',
  },
  pillText: {
    fontWeight: '900',
    color: '#0F172A',
    fontSize: 14,
  },
  scrollBody: {
    padding: 18,
    paddingBottom: 36,
    maxWidth: 480,
    width: '100%',
    alignSelf: 'center',
  },
  screenWrapper: {
    gap: 12,
  },
  screenTitle: {
    fontSize: 24,
    fontWeight: '900',
    color: '#0F172A',
    textAlign: 'center',
  },
  screenSubtitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#475569',
    textAlign: 'center',
    marginTop: -6,
  },
  oceanMapCard: {
    backgroundColor: '#BAE6FD',
    borderRadius: 26,
    borderWidth: 3,
    borderColor: '#0F172A',
    paddingVertical: 24,
    paddingHorizontal: 16,
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  waveDeco: {
    position: 'absolute',
    fontSize: 22,
    opacity: 0.45,
  },
  mapStepWrapper: {
    alignItems: 'center',
    marginVertical: 4,
  },
  islandTag: {
    backgroundColor: '#86EFAC',
    borderWidth: 2,
    borderColor: '#0F172A',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 3,
    marginBottom: 6,
  },
  islandTagText: {
    fontSize: 11,
    fontWeight: '900',
    color: '#0F172A',
  },
  mapNodeCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#FFFFFF',
    borderWidth: 3,
    borderColor: '#0F172A',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 0,
    elevation: 4,
  },
  mapNodeDone: {
    backgroundColor: '#4ADE80',
  },
  mapNodeCurrent: {
    backgroundColor: '#FACC15',
  },
  mapNodeNumber: {
    fontSize: 22,
    fontWeight: '900',
    color: '#0F172A',
  },
  nodeCaptionBox: {
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    borderWidth: 2,
    borderColor: '#0F172A',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 3,
    marginTop: 5,
  },
  nodeCaptionTitle: {
    fontSize: 12,
    fontWeight: '800',
    color: '#0F172A',
  },
  pathConnector: {
    width: 6,
    height: 22,
    backgroundColor: '#FFFFFF',
    borderLeftWidth: 2,
    borderRightWidth: 2,
    borderColor: '#0F172A',
    marginTop: 4,
  },
  mapMascotFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 18,
    gap: 10,
  },
  mapTipBubble: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2.5,
    borderColor: '#0F172A',
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  mapTipText: {
    fontSize: 13,
    fontWeight: '800',
    color: '#0F172A',
  },
  sketchCard: {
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
    gap: 14,
  },
  taskRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 6,
  },
  taskCheckbox: {
    width: 28,
    height: 28,
    borderRadius: 7,
    borderWidth: 2.5,
    borderColor: '#0F172A',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  taskCheckboxDone: {
    backgroundColor: '#4ADE80',
  },
  taskCheckIcon: {
    fontWeight: '900',
    fontSize: 16,
    color: '#0F172A',
  },
  taskTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F172A',
  },
  taskTitleDone: {
    textDecorationLine: 'line-through',
    color: '#64748B',
  },
  taskRewardSub: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0284C7',
  },
  timerBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F1F5F9',
    borderWidth: 2,
    borderColor: '#0F172A',
    borderRadius: 16,
    paddingVertical: 10,
    gap: 8,
  },
  clockIcon: {
    fontSize: 22,
  },
  timerText: {
    fontSize: 16,
    fontWeight: '900',
    color: '#0F172A',
  },
  showcaseBoard: {
    backgroundColor: '#E2E8F0',
    borderRadius: 24,
    borderWidth: 3,
    borderColor: '#0F172A',
    padding: 18,
  },
  boardTopBar: {
    height: 12,
    backgroundColor: '#94A3B8',
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#0F172A',
    marginBottom: 18,
  },
  medalsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 14,
  },
  medalSlot: {
    width: '47%',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderWidth: 2.5,
    borderColor: '#0F172A',
    padding: 14,
    alignItems: 'center',
  },
  medalCircle: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#FEF08A',
    borderWidth: 2.5,
    borderColor: '#0F172A',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  medalLocked: {
    backgroundColor: '#CBD5E1',
  },
  medalEmoji: {
    fontSize: 28,
  },
  medalTitle: {
    fontSize: 14,
    fontWeight: '900',
    color: '#0F172A',
    textAlign: 'center',
  },
  medalPoints: {
    fontSize: 13,
    fontWeight: '800',
    color: '#D97706',
    marginTop: 4,
  },
  xpBarOuter: {
    height: 20,
    backgroundColor: '#E2E8F0',
    borderRadius: 999,
    borderWidth: 2.5,
    borderColor: '#0F172A',
    overflow: 'hidden',
  },
  xpBarInner: {
    height: '100%',
    backgroundColor: '#38BDF8',
  },
  profileStatBig: {
    fontSize: 22,
    fontWeight: '900',
    color: '#0F172A',
    textAlign: 'center',
  },
  profileDivider: {
    height: 2,
    backgroundColor: '#E2E8F0',
  },
  profileRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 4,
  },
  profileRowLabel: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F172A',
  },
  profileRowValue: {
    fontSize: 20,
    fontWeight: '900',
    color: '#0284C7',
  },
  leagueHeader: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0284C7',
    textAlign: 'center',
    marginTop: -6,
  },
  leagueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: '#0F172A',
    backgroundColor: '#F8FAFC',
    gap: 10,
  },
  leagueRowHighlight: {
    backgroundColor: '#FEF9C3',
  },
  rankNumber: {
    fontSize: 18,
    fontWeight: '900',
    color: '#0F172A',
    width: 22,
    textAlign: 'center',
  },
  rankAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#BAE6FD',
    borderWidth: 2,
    borderColor: '#0F172A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rankName: {
    fontSize: 15,
    fontWeight: '800',
    color: '#0F172A',
  },
  rankXp: {
    fontSize: 12,
    fontWeight: '700',
    color: '#475569',
  },
  trendIcon: {
    fontSize: 18,
  },
  bottomTabBar: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 3,
    borderTopColor: '#0F172A',
    paddingVertical: 10,
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    gap: 2,
  },
  tabEmoji: {
    fontSize: 20,
  },
  tabText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#64748B',
  },
  tabTextActive: {
    color: '#0284C7',
  },
});
