import { ProgressBar } from '@/components/ui/ProgressBar';
import { ScreenWrapper } from '@/components/ui/ScreenWrapper';
import { COLORS, Fonts, SHADOWS } from '@/constants/theme';
import { useSystemStore } from '@/store/store';
import { Activity, BookOpen, CheckCircle, ChevronRight, Cpu, Eye, EyeOff, Skull, Star, Zap } from 'lucide-react-native';
import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function DashboardScreen() {
  const player = useSystemStore((state) => state.player);
  const quests = useSystemStore((state) => state.quests);
  const completeQuest = useSystemStore((state) => state.completeQuest);
  const endDay = useSystemStore((state) => state.endDay);
  const [hideCompleted, setHideCompleted] = useState(true);

  const renderQuestSection = (title: string, icon: React.ReactNode, type: 'daily' | 'bonus' | 'levelup') => {
    const filteredQuests = quests.filter((q) => q.type === type && (!hideCompleted || !q.completed));
    if (filteredQuests.length === 0) return null;

    return (
      <View style={styles.section}>
        <View style={styles.questsHeader}>
          {icon}
          <Text style={styles.questsTitle}>{title}</Text>
        </View>

        <View style={styles.questsList}>
          {filteredQuests.map((quest) => (
            <View
              key={quest.id}
              style={[
                styles.questCard,
                quest.completed && styles.questCardCompleted,
              ]}
            >
              <View style={styles.questInfo}>
                <Text
                  style={[
                    styles.questTitle,
                    quest.completed && styles.questTitleCompleted,
                  ]}
                >
                  {quest.title}
                </Text>
                <View style={styles.questRewardContainer}>
                  <View style={styles.rewardItem}>
                    <Text style={styles.questRewardText}>✨ {quest.xp}</Text>
                  </View>
                  <View style={styles.rewardItem}>
                    <Text style={styles.questRewardText}>🪙 {quest.coins}</Text>
                  </View>
                  {quest.energyType === 'mental' && (
                    <View style={styles.rewardItem}>
                      <Text style={[styles.questRewardText, { color: COLORS.textWhite }]}>🧠 {quest.energyCost}</Text>
                    </View>
                  )}
                  {quest.energyType === 'physical' && (
                    <View style={styles.rewardItem}>
                      <Text style={[styles.questRewardText, { color: COLORS.textWhite }]}>⚡ {quest.energyCost}</Text>
                    </View>
                  )}
                  {quest.penalty && (
                    <View style={styles.rewardItem}>
                      <Skull color={COLORS.danger} size={14} />
                    </View>
                  )}
                </View>
              </View>

              {!quest.completed ? (
                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() => completeQuest(quest.id)}
                  style={styles.completeButton}
                >
                  <ChevronRight color={COLORS.primary} size={24} />
                </TouchableOpacity>
              ) : (
                <CheckCircle color={COLORS.textMuted} size={24} />
              )}
            </View>
          ))}
        </View>
      </View>
    );
  };

  return (
    <ScreenWrapper>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Atributos Base</Text>
        <View style={styles.statsCard}>
          <View style={styles.statRow}>
            <View style={styles.statHeader}>
              <View style={styles.statLabelContainer}>
                <Cpu color={COLORS.info} size={16} />
                <Text style={[styles.statLabel, { color: COLORS.info }]}>Foco Mental</Text>
              </View>
              <Text style={styles.statValue}>{player.focus}/100</Text>
            </View>
            <ProgressBar current={player.focus} max={100} color={COLORS.info} glowColor={COLORS.info} />
          </View>

          <View style={styles.statRow}>
            <View style={styles.statHeader}>
              <View style={styles.statLabelContainer}>
                <Activity color={COLORS.danger} size={16} />
                <Text style={[styles.statLabel, { color: COLORS.danger }]}>Energia</Text>
              </View>
              <Text style={styles.statValue}>{player.energy}/100</Text>
            </View>
            <ProgressBar current={player.energy} max={100} color={COLORS.danger} glowColor={COLORS.danger} />
          </View>
        </View>
      </View>


      {renderQuestSection('Missões Diárias', <BookOpen color={COLORS.primary} size={20} />, 'daily')}
      {renderQuestSection('Missões Bônus', <Star color={COLORS.warning} size={20} />, 'bonus')}
      {renderQuestSection('Missões de Up', <Zap color={COLORS.info} size={20} />, 'levelup')}

      <TouchableOpacity activeOpacity={0.7} style={styles.endDayButton} onPress={endDay}>
        <Text style={styles.endDayButtonText}>FINALIZAR O DIA</Text>
      </TouchableOpacity>

      <View style={styles.filterContainer}>
        <TouchableOpacity
          style={styles.filterToggle}
          activeOpacity={0.7}
          onPress={() => setHideCompleted(!hideCompleted)}
        >
          {hideCompleted ? <EyeOff color={COLORS.textSecondary} size={16} /> : <Eye color={COLORS.primary} size={16} />}
          <Text style={[styles.filterToggleText, !hideCompleted && { color: COLORS.primary }]}>
            {hideCompleted ? 'Mostrar missões concluídas' : 'Ocultar missões concluídas'}
          </Text>
        </TouchableOpacity>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    color: COLORS.textSecondary,
    fontFamily: Fonts.sans,
    fontSize: 12,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 12,
  },
  filterContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginBottom: 16,
  },
  filterToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.surface,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
  },
  filterToggleText: {
    color: COLORS.textSecondary,
    fontFamily: Fonts.sans,
    fontSize: 12,
    fontWeight: '600',
  },
  statsCard: {
    backgroundColor: 'rgba(15, 23, 42, 0.8)', // slate-900/80
    borderColor: COLORS.borderLight,
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    ...SHADOWS.primaryGlow,
    shadowOpacity: 0.1,
  },
  statRow: {
    marginBottom: 16,
  },
  statHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  statLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statLabel: {
    fontFamily: Fonts.sans,
    fontSize: 12,
    fontWeight: '500',
  },
  statValue: {
    color: COLORS.textPrimary,
    fontFamily: Fonts.mono,
    fontSize: 12,
  },
  questsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  questsTitle: {
    color: COLORS.primary,
    fontFamily: Fonts.sans,
    fontSize: 14,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  questsList: {
    gap: 12,
  },
  questCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderColor: 'rgba(22, 78, 99, 0.5)', // cyan-900/50
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    ...SHADOWS.primaryGlow,
    shadowOpacity: 0.2,
  },
  questCardCompleted: {
    backgroundColor: 'rgba(30, 41, 59, 0.5)', // slate-800/50
    borderColor: COLORS.borderLight,
    opacity: 0.6,
    shadowOpacity: 0,
  },
  questInfo: {
    flex: 1,
    paddingRight: 16,
  },
  questTitle: {
    color: COLORS.textTitle,
    fontFamily: Fonts.sans,
    fontSize: 14,
    fontWeight: '600',
    marginTop: 8,
  },
  questTitleCompleted: {
    color: COLORS.textSecondary,
    textDecorationLine: 'line-through',
  },
  questRewardContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 8,
  },
  rewardItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  questRewardText: {
    color: COLORS.textWhite,
    fontFamily: Fonts.mono,
    fontSize: 12,
    fontWeight: 'bold',
  },
  completeButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.primaryDarker,
    borderColor: COLORS.primary,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.primaryGlow,
    shadowOpacity: 0.5,
  },
  endDayButton: {
    backgroundColor: 'rgba(220, 38, 38, 0.1)', // danger/10
    borderColor: COLORS.danger,
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 40,
  },
  endDayButtonText: {
    color: COLORS.danger,
    fontFamily: Fonts.sans,
    fontSize: 14,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
});
