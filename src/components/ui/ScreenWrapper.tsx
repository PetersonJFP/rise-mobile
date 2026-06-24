import { COLORS, Fonts } from '@/constants/theme';
import { useSystemStore } from '@/store/store';
import { useRouter } from 'expo-router';
import { Coins, User } from 'lucide-react-native';
import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export const ScreenWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const player = useSystemStore((state) => state.player);
  const xpPercentage = (player.xp / player.nextLevelXp) * 100;
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <View style={styles.playerInfo}>
          <TouchableOpacity activeOpacity={0.8} onPress={() => router.push('/admin')}>
            <View style={styles.avatarContainer}>
              <User color={COLORS.primary} size={24} />
            </View>
          </TouchableOpacity>
          <View>
            <Text style={styles.playerName}>JOGADOR</Text>
            <Text style={styles.playerLevel}>Nível {player.level}</Text>
          </View>
        </View>

        <View style={styles.xpContainer}>
          <View style={styles.coinsBadge}>
            <Coins color={COLORS.warning} size={10} />
            <Text style={styles.coinsBadgeText}>{player.coins} Coins</Text>
          </View>
          <Text style={styles.xpText}>XP: {player.xp}/{player.nextLevelXp}</Text>
          <View style={styles.xpBarBackground}>
            <View style={[styles.xpBarFill, { width: `${xpPercentage}%` }]} />
          </View>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.contentContainer} style={styles.scrollView}>
        {children}
      </ScrollView>

      {/* Decorative scanline effect can be implemented as a background overlay here if needed */}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    backgroundColor: COLORS.surfaceLight,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderPrimary,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.8,
    shadowRadius: 20,
    elevation: 10,
    zIndex: 10,
  },
  playerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatarContainer: {
    width: 48,
    height: 48,
    backgroundColor: COLORS.surface,
    borderWidth: 2,
    borderColor: COLORS.primary,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 3,
  },
  playerName: {
    color: COLORS.textTitle,
    fontFamily: Fonts.sans,
    fontWeight: 'bold',
    letterSpacing: 1,
    fontSize: 14,
  },
  playerLevel: {
    color: COLORS.primary,
    fontFamily: Fonts.mono,
    fontSize: 12,
  },
  xpContainer: {
    alignItems: 'flex-end',
  },
  xpText: {
    color: COLORS.textMuted,
    fontFamily: Fonts.mono,
    fontSize: 10,
    marginBottom: 4,
  },
  xpBarBackground: {
    width: 96,
    height: 4,
    backgroundColor: COLORS.surface,
    borderRadius: 2,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  xpBarFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: 2,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 8,
    elevation: 3,
  },
  coinsBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(234, 179, 8, 0.1)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: 'rgba(234, 179, 8, 0.3)',
    gap: 4,
    marginBottom: 6,
  },
  coinsBadgeText: {
    color: COLORS.warning,
    fontFamily: Fonts.mono,
    fontSize: 10,
    fontWeight: 'bold',
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    padding: 20,
    paddingBottom: 40,
  },
});
