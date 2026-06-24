import { ProgressBar } from '@/components/ui/ProgressBar';
import { ScreenWrapper } from '@/components/ui/ScreenWrapper';
import { COLORS, Fonts, SHADOWS } from '@/constants/theme';
import { useSystemStore } from '@/store/store';
import { Activity, BookOpen, CheckCircle, ChevronRight, Coins, Cpu, Star, Zap, Brain } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function DashboardScreen() {
  const player = useSystemStore((state) => state.player);
  const quests = useSystemStore((state) => state.quests);
  const completeQuest = useSystemStore((state) => state.completeQuest);
  const endDay = useSystemStore((state) => state.endDay);

  const renderQuestSection = (title: string, icon: React.ReactNode, type: 'daily' | 'bonus' | 'levelup') => {
    const filteredQuests = quests.filter((q) => q.type === type);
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
                <View style={styles.questCategoryBadge}>
                  <Text style={styles.questCategoryText}>[{quest.category}]</Text>
                </View>
                <Text
                  style={[
                    styles.questTitle,
                    quest.completed && styles.questTitleCompleted,
                  ]}
                >
                  {quest.title}
                </Text>
                <View style={styles.questRewardContainer}>
                  <Text style={styles.questRewardText}>💰 {quest.xp} XP | 🪙 {quest.coins} Coins</Text>
                  {quest.energyType === 'mental' && (
                    <Text style={[styles.questRewardText, { color: COLORS.info, marginLeft: 8 }]}>🧠 -{quest.energyCost} Foco</Text>
                  )}
                  {quest.energyType === 'physical' && (
                    <Text style={[styles.questRewardText, { color: COLORS.danger, marginLeft: 8 }]}>⚡ -{quest.energyCost} Energia</Text>
                  )}
                  {quest.penalty && (
                    <Text style={[styles.questRewardText, { color: COLORS.danger, marginLeft: 8 }]}>⚠️ Penalidade (2x)</Text>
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
        <View style={styles.sectionHeaderWithCoins}>
          <Text style={styles.sectionTitleNoMargin}>Atributos Base</Text>
          <View style={styles.coinsBadge}>
            <Coins color={COLORS.warning} size={14} />
            <Text style={styles.coinsBadgeText}>{player.coins} Coins</Text>
          </View>
        </View>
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
  questCategoryBadge: {
    backgroundColor: 'rgba(8, 51, 68, 0.5)', // cyan-950/50
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    alignSelf: 'flex-start',
  },
  questCategoryText: {
    color: COLORS.primary,
    fontFamily: Fonts.mono,
    fontSize: 10,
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
    gap: 16,
    marginTop: 8,
  },
  questRewardText: {
    color: COLORS.warning,
    fontFamily: Fonts.mono,
    fontSize: 12,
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
  sectionHeaderWithCoins: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitleNoMargin: {
    color: COLORS.textSecondary,
    fontFamily: Fonts.sans,
    fontSize: 12,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  coinsBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(234, 179, 8, 0.1)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(234, 179, 8, 0.3)',
    gap: 4,
  },
  coinsBadgeText: {
    color: COLORS.warning,
    fontFamily: Fonts.mono,
    fontSize: 12,
    fontWeight: 'bold',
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
