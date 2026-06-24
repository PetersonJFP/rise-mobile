import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Star, CheckCircle } from 'lucide-react-native';
import { ScreenWrapper } from '@/components/ui/ScreenWrapper';
import { COLORS, Fonts, SHADOWS } from '@/constants/theme';
import { useSystemStore } from '@/store/store';

export default function PerksScreen() {
  const player = useSystemStore((state) => state.player);
  const perks = useSystemStore((state) => state.perks);
  const purchasePerk = useSystemStore((state) => state.purchasePerk);

  const availablePerks = perks.filter((p) => !p.acquired);
  const acquiredPerks = perks.filter((p) => p.acquired);

  return (
    <ScreenWrapper>
      <View style={styles.header}>
        <View>
          <View style={styles.titleContainer}>
            <Star color={COLORS.primary} size={20} />
            <Text style={styles.title}>Códex de Vantagens</Text>
          </View>
          <Text style={styles.subtitle}>Conhecimentos teóricos isolados.</Text>
        </View>
        <View style={styles.pointsBadge}>
          <Text style={styles.pointsText}>Pontos: {player.perkPoints}</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Disponíveis para Estudo</Text>
        <View style={styles.perkList}>
          {availablePerks.map((perk) => {
            const canAfford = player.perkPoints >= (perk.cost || 0);
            return (
              <View key={perk.id} style={styles.perkCard}>
                <View style={styles.perkInfo}>
                  <Text style={styles.perkName}>{perk.name}</Text>
                  <Text style={styles.perkCategory}>{perk.category}</Text>
                </View>
                <TouchableOpacity
                  activeOpacity={0.7}
                  disabled={!canAfford}
                  onPress={() => purchasePerk(perk.id)}
                  style={[
                    styles.purchaseButton,
                    canAfford ? styles.purchaseButtonActive : styles.purchaseButtonDisabled,
                  ]}
                >
                  <Text
                    style={[
                      styles.purchaseButtonText,
                      canAfford ? styles.purchaseButtonTextActive : styles.purchaseButtonTextDisabled,
                    ]}
                  >
                    Custo: {perk.cost} Pt
                  </Text>
                </TouchableOpacity>
              </View>
            );
          })}
        </View>
      </View>

      <View style={[styles.section, { marginTop: 32 }]}>
        <Text style={[styles.sectionTitle, { color: COLORS.textMuted }]}>Vantagens Adquiridas</Text>
        <View style={styles.acquiredList}>
          {acquiredPerks.map((perk) => (
            <View key={perk.id} style={styles.acquiredCard}>
              <View style={styles.checkIconContainer}>
                <CheckCircle color={COLORS.success} size={20} />
              </View>
              <Text style={styles.acquiredName}>{perk.name}</Text>
            </View>
          ))}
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
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  title: {
    color: COLORS.primary,
    fontFamily: Fonts.sans,
    fontSize: 14,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  subtitle: {
    color: COLORS.textMuted,
    fontFamily: Fonts.sans,
    fontSize: 12,
    marginTop: 4,
  },
  pointsBadge: {
    backgroundColor: 'rgba(8, 51, 68, 0.5)', // cyan-950/50
    borderColor: COLORS.borderPrimary,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
    ...SHADOWS.primaryGlow,
    shadowOpacity: 0.3,
  },
  pointsText: {
    color: COLORS.primary,
    fontFamily: Fonts.mono,
    fontSize: 12,
  },
  section: {},
  sectionTitle: {
    color: COLORS.textSecondary,
    fontFamily: Fonts.sans,
    fontSize: 12,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 12,
  },
  perkList: {
    gap: 12,
  },
  perkCard: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.borderLight,
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  perkInfo: {
    flex: 1,
    paddingRight: 16,
  },
  perkName: {
    color: COLORS.textTitle,
    fontFamily: Fonts.sans,
    fontSize: 14,
    fontWeight: 'bold',
  },
  perkCategory: {
    color: COLORS.textMuted,
    fontFamily: Fonts.sans,
    fontSize: 12,
    marginTop: 4,
  },
  purchaseButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
    borderWidth: 1,
  },
  purchaseButtonActive: {
    backgroundColor: COLORS.primaryDarker,
    borderColor: COLORS.primaryDark,
  },
  purchaseButtonDisabled: {
    backgroundColor: COLORS.surfaceHover,
    borderColor: COLORS.borderLight,
    opacity: 0.5,
  },
  purchaseButtonText: {
    fontFamily: Fonts.sans,
    fontSize: 10,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  purchaseButtonTextActive: {
    color: COLORS.primary,
  },
  purchaseButtonTextDisabled: {
    color: COLORS.textMuted,
  },
  acquiredList: {
    gap: 8,
  },
  acquiredCard: {
    backgroundColor: 'rgba(15, 23, 42, 0.5)', // slate-900/50
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    opacity: 0.7,
  },
  checkIconContainer: {
    backgroundColor: COLORS.surfaceHover,
    padding: 6,
    borderRadius: 4,
  },
  acquiredName: {
    color: COLORS.textPrimary,
    fontFamily: Fonts.sans,
    fontSize: 14,
  },
});
