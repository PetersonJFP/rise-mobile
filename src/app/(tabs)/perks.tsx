import { ScreenWrapper } from '@/components/ui/ScreenWrapper';
import { COLORS, Fonts } from '@/constants/theme';
import { useSystemStore } from '@/store/store';
import { CheckCircle, Star } from 'lucide-react-native';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function PerksScreen() {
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
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Disponíveis para Estudo</Text>
        <View style={styles.perkList}>
          {availablePerks.map((perk) => {
            return (
              <View key={perk.id} style={styles.perkCard}>
                <View style={styles.perkInfo}>
                  <Text style={styles.perkName}>{perk.name}</Text>
                  <Text style={styles.perkDescription}>{perk.description}</Text>
                </View>
                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() => purchasePerk(perk.id)}
                  style={[
                    styles.purchaseButton,
                    styles.purchaseButtonActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.purchaseButtonText,
                      styles.purchaseButtonTextActive,
                    ]}
                  >
                    Adquirir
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
              <View style={{ flex: 1 }}>
                <Text style={styles.acquiredName}>{perk.name}</Text>
                <Text style={styles.perkDescription}>{perk.description}</Text>
              </View>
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
  perkDescription: {
    color: COLORS.textMuted,
    fontFamily: Fonts.sans,
    fontSize: 12,
    marginTop: 4,
    lineHeight: 16,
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
