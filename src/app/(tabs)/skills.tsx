import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { TrendingUp } from 'lucide-react-native';
import { ScreenWrapper } from '@/components/ui/ScreenWrapper';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { COLORS, Fonts, SHADOWS } from '@/constants/theme';
import { useSystemStore } from '@/store/store';

export default function SkillsScreen() {
  const skills = useSystemStore((state) => state.skills);
  const skillsList = Object.values(skills);

  return (
    <ScreenWrapper>
      <View style={styles.header}>
        <TrendingUp color={COLORS.primary} size={20} />
        <Text style={styles.title}>Constelações</Text>
      </View>

      <View style={styles.skillsList}>
        {skillsList.map((skill, index) => (
          <View key={index} style={styles.skillCard}>
            <View style={styles.skillHeader}>
              <Text style={styles.skillName}>{skill.name}</Text>
              <Text style={styles.skillLevel}>Nv {skill.level}</Text>
            </View>
            <ProgressBar current={skill.xp} max={100} color={COLORS.primary} glowColor={COLORS.primaryGlow} />
          </View>
        ))}
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 24,
  },
  title: {
    color: COLORS.primary,
    fontFamily: Fonts.sans,
    fontSize: 14,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  skillsList: {
    gap: 16,
  },
  skillCard: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
  },
  skillHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 12,
  },
  skillName: {
    color: COLORS.textTitle,
    fontFamily: Fonts.sans,
    fontSize: 14,
    fontWeight: '500',
  },
  skillLevel: {
    color: COLORS.primary,
    fontFamily: Fonts.mono,
    fontSize: 12,
  },
});
