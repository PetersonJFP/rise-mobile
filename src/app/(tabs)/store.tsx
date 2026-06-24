import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { ShoppingCart, Coins } from 'lucide-react-native';
import { ScreenWrapper } from '@/components/ui/ScreenWrapper';
import { COLORS, Fonts, SHADOWS } from '@/constants/theme';
import { useSystemStore } from '@/store/store';

export default function StoreScreen() {
  const player = useSystemStore((state) => state.player);
  const storeItems = useSystemStore((state) => state.storeItems);
  const purchaseStoreItem = useSystemStore((state) => state.purchaseStoreItem);

  return (
    <ScreenWrapper>
      <View style={styles.header}>
        <View style={styles.headerTitleContainer}>
          <ShoppingCart color={COLORS.primary} size={24} />
          <Text style={styles.title}>Mercado Clandestino</Text>
        </View>
        <View style={styles.coinsContainer}>
          <Coins color={COLORS.warning} size={18} />
          <Text style={styles.coinsText}>{player.coins}</Text>
        </View>
      </View>

      <Text style={styles.subtitle}>Adquira recompensas e permissões do mundo real utilizando as moedas adquiridas nas suas missões.</Text>

      <ScrollView style={styles.itemsList} showsVerticalScrollIndicator={false}>
        {storeItems.map((item) => (
          <View key={item.id} style={styles.itemCard}>
            <View style={styles.itemInfo}>
              <Text style={styles.itemTitle}>{item.title}</Text>
              <Text style={styles.itemDescription}>{item.description}</Text>
              <View style={styles.itemCostContainer}>
                <Coins color={COLORS.warning} size={14} />
                <Text style={styles.itemCostText}>{item.cost} Coins</Text>
              </View>
            </View>

            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => purchaseStoreItem(item.id)}
              style={[
                styles.purchaseButton,
                player.coins < item.cost && styles.purchaseButtonDisabled
              ]}
              disabled={player.coins < item.cost}
            >
              <Text style={styles.purchaseButtonText}>Comprar</Text>
            </TouchableOpacity>
          </View>
        ))}
        <View style={{ height: 40 }} />
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  headerTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  title: {
    color: COLORS.primary,
    fontFamily: Fonts.sans,
    fontSize: 20,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  coinsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(234, 179, 8, 0.15)', // warning with opacity
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    gap: 6,
    borderWidth: 1,
    borderColor: 'rgba(234, 179, 8, 0.3)',
  },
  coinsText: {
    color: COLORS.warning,
    fontFamily: Fonts.mono,
    fontSize: 16,
    fontWeight: 'bold',
  },
  subtitle: {
    color: COLORS.textSecondary,
    fontFamily: Fonts.sans,
    fontSize: 14,
    marginBottom: 24,
    lineHeight: 20,
  },
  itemsList: {
    flex: 1,
  },
  itemCard: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.borderLight,
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    ...SHADOWS.primaryGlow,
    shadowOpacity: 0.1,
  },
  itemInfo: {
    flex: 1,
    paddingRight: 16,
  },
  itemTitle: {
    color: COLORS.textTitle,
    fontFamily: Fonts.sans,
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  itemDescription: {
    color: COLORS.textSecondary,
    fontFamily: Fonts.sans,
    fontSize: 12,
    marginBottom: 8,
  },
  itemCostContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  itemCostText: {
    color: COLORS.warning,
    fontFamily: Fonts.mono,
    fontSize: 14,
    fontWeight: 'bold',
  },
  purchaseButton: {
    backgroundColor: COLORS.primaryDarker,
    borderColor: COLORS.primary,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  purchaseButtonDisabled: {
    backgroundColor: COLORS.surfaceLight,
    borderColor: COLORS.border,
    opacity: 0.5,
  },
  purchaseButtonText: {
    color: COLORS.primary,
    fontFamily: Fonts.sans,
    fontSize: 12,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
});
