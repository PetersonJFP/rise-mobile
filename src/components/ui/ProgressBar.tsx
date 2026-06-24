import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet } from 'react-native';
import { COLORS } from '@/constants/theme';

interface ProgressBarProps {
  current: number;
  max: number;
  color?: string;
  glowColor?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  current,
  max,
  color = COLORS.primary,
  glowColor = COLORS.primaryGlow,
}) => {
  const widthAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const percentage = max > 0 ? Math.min(Math.max((current / max) * 100, 0), 100) : 0;
    Animated.timing(widthAnim, {
      toValue: percentage,
      duration: 500,
      useNativeDriver: false, // width animation doesn't support native driver in RN
    }).start();
  }, [current, max]);

  const width = widthAnim.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.fill,
          {
            backgroundColor: color,
            width,
            shadowColor: glowColor,
            shadowOffset: { width: 0, height: 0 },
            shadowOpacity: 0.8,
            shadowRadius: 6,
            elevation: 4,
          },
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 10,
    backgroundColor: COLORS.surface,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: COLORS.surfaceHighlight,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 5,
  },
});
