import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Easing } from 'react-native';
import { AlertCircle } from 'lucide-react-native';
import { COLORS, Fonts } from '@/constants/theme';
import { useSystemStore } from '@/store/store';

export const SystemPopup = () => {
  const systemMessage = useSystemStore((state) => state.systemMessage);
  const opacityAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (systemMessage) {
      Animated.sequence([
        Animated.timing(opacityAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
          easing: Easing.out(Easing.ease),
        }),
        Animated.timing(opacityAnim, {
          toValue: 1,
          duration: 2400, // Stay visible
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
          easing: Easing.in(Easing.ease),
        }),
      ]).start();
    }
  }, [systemMessage]);

  if (!systemMessage) return null;

  return (
    <Animated.View style={[styles.overlay, { opacity: opacityAnim }]} pointerEvents="none">
      <View style={styles.popupContainer}>
        <AlertCircle color={COLORS.primary} size={48} style={styles.icon} />
        <Text style={styles.title}>Aviso do Sistema</Text>
        <Text style={styles.messageTitle}>{systemMessage.title}</Text>
        <Text style={styles.messageSubtitle}>{systemMessage.subtitle}</Text>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    zIndex: 9999,
  },
  popupContainer: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.primary,
    borderWidth: 2,
    padding: 24,
    borderRadius: 8,
    alignItems: 'center',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 20,
    elevation: 10,
    width: '80%',
    maxWidth: 320,
  },
  icon: {
    marginBottom: 8,
  },
  title: {
    color: COLORS.primary,
    fontFamily: Fonts.sans,
    fontWeight: 'bold',
    fontSize: 18,
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  messageTitle: {
    color: COLORS.textWhite,
    fontFamily: Fonts.mono,
    fontSize: 16,
    marginTop: 8,
    textAlign: 'center',
  },
  messageSubtitle: {
    color: COLORS.primary,
    fontFamily: Fonts.sans,
    fontSize: 14,
    marginTop: 4,
    textAlign: 'center',
    opacity: 0.8,
  },
});
