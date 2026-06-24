import { ScreenWrapper } from '@/components/ui/ScreenWrapper';
import { COLORS, Fonts, SHADOWS } from '@/constants/theme';
import { useSystemStore } from '@/store/store';
import { useRouter } from 'expo-router';
import { AlertCircle, ArrowUpCircle, CheckCircle, Lock, Play, Server, Swords } from 'lucide-react-native';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function LegionScreen() {
  const router = useRouter();
  const bots = useSystemStore((state) => state.bots);
  const blueprints = useSystemStore((state) => state.blueprints);
  const perks = useSystemStore((state) => state.perks);
  const initiateBossFight = useSystemStore((state) => state.initiateBossFight);
  const upgradeBotRank = useSystemStore((state) => state.upgradeBotRank);

  const checkPerkRequirements = (requiredPerkIds: number[]) => {
    return requiredPerkIds.every((reqId) => {
      const perk = perks.find((p) => p.id === reqId);
      return perk && perk.acquired;
    });
  };

  const handleInitiateFight = (blueprintId: number) => {
    initiateBossFight(blueprintId);
    router.push(`/boss-fight/${blueprintId}`);
  };

  return (
    <ScreenWrapper>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>A Legião</Text>
          <Text style={styles.subtitle}>Exército de Bots Ativos: {bots.length}</Text>
        </View>
        <Server color={COLORS.borderPrimary} size={40} />
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Play color={COLORS.success} size={16} />
          <Text style={styles.sectionTitle}>Operação Atual</Text>
        </View>
        <View style={styles.botList}>
          {bots.map((bot) => (
            <View key={bot.id} style={styles.botCard}>
              <View style={styles.botCardAccent} />
              <View style={styles.botHeader}>
                <View style={styles.botInfo}>
                  <Text style={styles.botName}>{bot.name}</Text>
                  <Text style={styles.botDesc}>{bot.desc}</Text>
                </View>
                <View style={styles.rankBadge}>
                  <Text style={styles.rankText}>Rank {bot.rank}</Text>
                </View>
              </View>
              <View style={styles.botActions}>
                {bot.rank !== 'S' && (
                  <TouchableOpacity
                    style={styles.upgradeButton}
                    onPress={() => upgradeBotRank(bot.id)}
                    activeOpacity={0.7}
                  >
                    <ArrowUpCircle color={COLORS.primary} size={12} />
                    <Text style={styles.upgradeText}>Upar Rank</Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          ))}
        </View>
      </View>

      <View style={[styles.section, { marginTop: 32 }]}>
        <View style={styles.sectionHeader}>
          <Lock color={COLORS.textMuted} size={16} />
          <Text style={[styles.sectionTitle, { color: COLORS.textMuted }]}>Blueprints / Chefes</Text>
        </View>
        <View style={styles.blueprintList}>
          {blueprints.map((blueprint) => {
            const isReady = checkPerkRequirements(blueprint.requiredPerks);
            return (
              <View
                key={blueprint.id}
                style={[
                  styles.blueprintCard,
                  isReady ? styles.blueprintCardReady : styles.blueprintCardLocked,
                ]}
              >
                <View style={styles.blueprintHeader}>
                  <View style={styles.blueprintInfo}>
                    <Text
                      style={[
                        styles.blueprintName,
                        isReady ? styles.blueprintNameReady : styles.blueprintNameLocked,
                      ]}
                    >
                      {blueprint.name}
                    </Text>
                    <Text style={styles.blueprintDesc}>{blueprint.desc}</Text>
                  </View>
                </View>

                <View style={styles.requirementsContainer}>
                  {blueprint.requiredPerks.map((reqId) => {
                    const perk = perks.find((p) => p.id === reqId);
                    const isAcquired = perk?.acquired;
                    return (
                      <View key={reqId} style={styles.requirementRow}>
                        {isAcquired ? (
                          <CheckCircle color={COLORS.success} size={14} />
                        ) : (
                          <AlertCircle color={COLORS.dangerGlow} size={14} />
                        )}
                        <Text
                          style={[
                            styles.requirementText,
                            isAcquired ? styles.requirementTextAcquired : styles.requirementTextMissing,
                          ]}
                        >
                          Req: {perk?.name}
                        </Text>
                      </View>
                    );
                  })}
                </View>

                {isReady ? (
                  <TouchableOpacity
                    style={styles.forgeButton}
                    onPress={() => handleInitiateFight(blueprint.id)}
                    activeOpacity={0.7}
                  >
                    <Swords color={COLORS.primary} size={16} />
                    <Text style={styles.forgeButtonText}>Iniciar Forja (Enfrentar Chefe)</Text>
                  </TouchableOpacity>
                ) : (
                  <View style={styles.forgeButtonDisabled}>
                    <Text style={styles.forgeButtonTextDisabled}>Perks Insuficientes</Text>
                  </View>
                )}
              </View>
            );
          })}
        </View>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    paddingBottom: 16,
    marginBottom: 24,
  },
  title: {
    color: COLORS.primary,
    fontFamily: Fonts.sans,
    fontSize: 18,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  subtitle: {
    color: COLORS.textMuted,
    fontFamily: Fonts.mono,
    fontSize: 12,
    marginTop: 4,
  },
  section: {},
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  sectionTitle: {
    color: COLORS.textSecondary,
    fontFamily: Fonts.sans,
    fontSize: 12,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  botList: {
    gap: 12,
  },
  botCard: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.borderLight,
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    position: 'relative',
    overflow: 'hidden',
  },
  botCardAccent: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
    backgroundColor: COLORS.primary,
    ...SHADOWS.primaryGlow,
  },
  botHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingLeft: 4,
  },
  botInfo: {
    flex: 1,
    paddingRight: 16,
  },
  botName: {
    color: COLORS.textTitle,
    fontFamily: Fonts.sans,
    fontSize: 14,
    fontWeight: 'bold',
  },
  botDesc: {
    color: COLORS.textMuted,
    fontFamily: Fonts.sans,
    fontSize: 12,
    marginTop: 4,
  },
  rankBadge: {
    backgroundColor: COLORS.surfaceHover,
    borderColor: COLORS.borderPrimary,
    borderWidth: 1,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  rankText: {
    color: COLORS.primary,
    fontFamily: Fonts.mono,
    fontSize: 10,
  },
  botActions: {
    marginTop: 16,
    paddingLeft: 4,
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
  },
  upgradeButton: {
    backgroundColor: 'rgba(8, 51, 68, 0.4)', // cyan-950/40
    borderColor: COLORS.primary,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  upgradeText: {
    color: COLORS.primary,
    fontFamily: Fonts.sans,
    fontSize: 12,
    fontWeight: 'bold',
  },
  maintenanceButton: {
    backgroundColor: COLORS.surfaceHover,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  maintenanceText: {
    color: COLORS.textPrimary,
    fontFamily: Fonts.sans,
    fontSize: 12,
  },
  blueprintList: {
    gap: 16,
  },
  blueprintCard: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
  },
  blueprintCardReady: {
    backgroundColor: COLORS.surface,
    borderColor: 'rgba(22, 78, 99, 0.5)', // cyan-900/50
  },
  blueprintCardLocked: {
    backgroundColor: 'rgba(15, 23, 42, 0.4)', // slate-900/40
    borderColor: COLORS.border,
    borderStyle: 'dashed',
  },
  blueprintHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  blueprintInfo: {
    flex: 1,
    paddingRight: 16,
  },
  blueprintName: {
    fontFamily: Fonts.sans,
    fontSize: 14,
    fontWeight: 'bold',
  },
  blueprintNameReady: {
    color: '#67e8f9', // cyan-300
  },
  blueprintNameLocked: {
    color: COLORS.textSecondary,
  },
  blueprintDesc: {
    color: COLORS.textMuted,
    fontFamily: Fonts.sans,
    fontSize: 12,
    marginTop: 4,
  },
  rankBadgeLocked: {
    backgroundColor: COLORS.surfaceHover,
    borderColor: COLORS.borderLight,
    borderWidth: 1,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  rankTextLocked: {
    color: COLORS.textSecondary,
    fontFamily: Fonts.mono,
    fontSize: 10,
  },
  requirementsContainer: {
    gap: 4,
    marginBottom: 16,
  },
  requirementRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  requirementText: {
    fontFamily: Fonts.mono,
    fontSize: 10,
  },
  requirementTextAcquired: {
    color: COLORS.success,
  },
  requirementTextMissing: {
    color: 'rgba(239, 68, 68, 0.7)', // red-500/70
  },
  forgeButton: {
    backgroundColor: 'rgba(8, 51, 68, 0.5)', // cyan-950/50
    borderColor: COLORS.primary,
    borderWidth: 1,
    paddingVertical: 10,
    borderRadius: 4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  forgeButtonText: {
    color: COLORS.primary,
    fontFamily: Fonts.sans,
    fontSize: 10,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  forgeButtonDisabled: {
    backgroundColor: '#020617', // slate-950
    borderColor: COLORS.border,
    borderWidth: 1,
    paddingVertical: 10,
    borderRadius: 4,
    alignItems: 'center',
  },
  forgeButtonTextDisabled: {
    color: COLORS.textMuted,
    fontFamily: Fonts.sans,
    fontSize: 10,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
});
