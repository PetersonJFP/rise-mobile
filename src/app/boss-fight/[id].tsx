import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, SafeAreaView, Animated, Easing } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Skull, CheckCircle, AlertCircle, Cpu } from 'lucide-react-native';
import { COLORS, Fonts, SHADOWS } from '@/constants/theme';
import { useSystemStore } from '@/store/store';

export default function BossFightScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const bossId = Number(id);

  const blueprints = useSystemStore((state) => state.blueprints);
  const bossState = useSystemStore((state) => state.bossState);
  
  const recordBossVictory = useSystemStore((state) => state.recordBossVictory);
  const recordBossFailure = useSystemStore((state) => state.recordBossFailure);
  const generateAIFeedback = useSystemStore((state) => state.generateAIFeedback);
  const acceptPenalty = useSystemStore((state) => state.acceptPenalty);

  const spinAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (bossState.status === 'fighting') {
      Animated.loop(
        Animated.timing(spinAnim, {
          toValue: 1,
          duration: 3000,
          easing: Easing.linear,
          useNativeDriver: true,
        })
      ).start();

      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.2,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
        ])
      ).start();
    }
  }, [bossState.status]);

  const spin = spinAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const blueprint = blueprints.find((b) => b.id === bossId) || blueprints.find((b) => b.id === bossState.activeBlueprintId);

  if (!blueprint) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          <Text style={styles.errorText}>Boss não encontrado.</Text>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Text style={styles.backButtonText}>Voltar</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const handleVictory = () => {
    recordBossVictory();
    router.back();
  };

  const handleAcceptPenalty = () => {
    acceptPenalty();
    router.back();
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.threatTitle}>Ameaça Nível {blueprint.rank}</Text>
          <Text style={styles.bossName}>{blueprint.name}</Text>
        </View>

        {bossState.status === 'fighting' && (
          <View style={styles.content}>
            <View style={styles.animationContainer}>
              <Animated.View
                style={[
                  styles.spinnerCircle,
                  { transform: [{ rotate: spin }] },
                ]}
              />
              <Animated.View style={[styles.skullIcon, { transform: [{ scale: pulseAnim }] }]}>
                <Skull color={COLORS.danger} size={40} />
              </Animated.View>
            </View>

            <View style={styles.descBox}>
              <Text style={styles.descText}>{blueprint.desc}</Text>
            </View>

            <View style={styles.actionButtons}>
              <TouchableOpacity style={styles.victoryButton} onPress={handleVictory} activeOpacity={0.7}>
                <CheckCircle color={COLORS.primary} size={20} />
                <Text style={styles.victoryButtonText}>Forja Concluída (Vitória)</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.failureButton} onPress={recordBossFailure} activeOpacity={0.7}>
                <Text style={styles.failureButtonText}>Registrar Falha</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {bossState.status === 'failed' && (
          <View style={styles.contentTopAligned}>
            <View style={styles.reportHeader}>
              <AlertCircle color={COLORS.danger} size={16} />
              <Text style={styles.reportTitle}>Relatório de Falha</Text>
            </View>
            <Text style={styles.reportSubtitle}>
              Descreva qual erro técnico ou lógico impediu a conclusão da construção.
            </Text>
            
            <TextInput
              style={styles.textInput}
              multiline
              placeholderTextColor={COLORS.textMuted}
              placeholder="Ex: O script parou no bloqueio do Cloudflare..."
              textAlignVertical="top"
            />

            <TouchableOpacity style={styles.aiButton} onPress={generateAIFeedback} activeOpacity={0.7}>
              <Cpu color={COLORS.textPrimary} size={18} />
              <Text style={styles.aiButtonText}>Enviar para Análise (IA)</Text>
            </TouchableOpacity>
          </View>
        )}

        {bossState.status === 'ai_feedback' && (
          <View style={styles.contentTopAligned}>
            <View style={styles.feedbackBox}>
              <Text style={styles.feedbackTitle}>Diagnóstico do Sistema</Text>
              <Text style={styles.feedbackText}>
                "O erro de Cloudflare ocorreu pois o Puppeteer padrão foi detectado. Necessário implementar proxies ou Stealth Plugin antes de prosseguir com a raspagem de dados em grande escala."
              </Text>
            </View>

            <View style={styles.trainingArc}>
              <Text style={styles.trainingTitle}>Arco de Treinamento Obrigatório</Text>
              <View style={styles.trainingItem}>
                <View style={styles.trainingCheckbox} />
                <Text style={styles.trainingText}>Ler documentação do Puppeteer-Stealth</Text>
              </View>
              <View style={styles.trainingItem}>
                <View style={styles.trainingCheckbox} />
                <Text style={styles.trainingText}>Testar rotação básica de User-Agents</Text>
              </View>
            </View>

            <View style={styles.footerSpacer} />
            <TouchableOpacity style={styles.penaltyButton} onPress={handleAcceptPenalty} activeOpacity={0.7}>
              <Text style={styles.penaltyButtonText}>Aceitar Penalidade</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    flex: 1,
    padding: 24,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
    marginTop: 16,
  },
  threatTitle: {
    color: COLORS.danger,
    fontFamily: Fonts.sans,
    fontSize: 16,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 2,
    textShadowColor: 'rgba(239, 68, 68, 0.8)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
  bossName: {
    color: COLORS.textTitle,
    fontFamily: Fonts.sans,
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 8,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  contentTopAligned: {
    flex: 1,
  },
  animationContainer: {
    width: 120,
    height: 120,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
  },
  spinnerCircle: {
    position: 'absolute',
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 2,
    borderColor: 'rgba(239, 68, 68, 0.3)', // red-500/30
    borderTopColor: COLORS.danger,
  },
  skullIcon: {
    position: 'absolute',
  },
  descBox: {
    backgroundColor: 'rgba(15, 23, 42, 0.5)', // slate-900/50
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 8,
    padding: 16,
    marginBottom: 32,
    width: '100%',
  },
  descText: {
    color: COLORS.textSecondary,
    fontFamily: Fonts.sans,
    fontSize: 14,
    textAlign: 'center',
  },
  actionButtons: {
    width: '100%',
    gap: 16,
  },
  victoryButton: {
    backgroundColor: 'rgba(8, 51, 68, 0.5)', // cyan-950/50
    borderColor: COLORS.primary,
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    ...SHADOWS.primaryGlow,
    shadowOpacity: 0.4,
  },
  victoryButtonText: {
    color: COLORS.primary,
    fontFamily: Fonts.sans,
    fontSize: 12,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  failureButton: {
    backgroundColor: COLORS.surface,
    borderColor: 'rgba(127, 29, 29, 0.5)', // red-900/50
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  failureButtonText: {
    color: 'rgba(239, 68, 68, 0.7)', // red-500/70
    fontFamily: Fonts.sans,
    fontSize: 12,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  reportHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.dangerDark,
    paddingBottom: 8,
    marginBottom: 8,
  },
  reportTitle: {
    color: '#f87171', // red-400
    fontFamily: Fonts.sans,
    fontSize: 14,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  reportSubtitle: {
    color: COLORS.textSecondary,
    fontFamily: Fonts.sans,
    fontSize: 12,
    marginBottom: 16,
  },
  textInput: {
    backgroundColor: '#020617', // slate-950
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 4,
    padding: 12,
    color: COLORS.textPrimary,
    fontFamily: Fonts.mono,
    fontSize: 14,
    height: 160,
  },
  aiButton: {
    backgroundColor: COLORS.surfaceHover,
    borderColor: COLORS.borderLight,
    borderWidth: 1,
    borderRadius: 4,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 24,
  },
  aiButtonText: {
    color: COLORS.textPrimary,
    fontFamily: Fonts.sans,
    fontSize: 12,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  feedbackBox: {
    backgroundColor: COLORS.surface,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.primary,
    padding: 16,
    borderRadius: 4,
    ...SHADOWS.primaryGlow,
    shadowOpacity: 0.1,
    marginBottom: 24,
  },
  feedbackTitle: {
    color: COLORS.primary,
    fontFamily: Fonts.sans,
    fontSize: 10,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 2,
    marginBottom: 8,
  },
  feedbackText: {
    color: COLORS.textPrimary,
    fontFamily: Fonts.mono,
    fontSize: 12,
    lineHeight: 18,
  },
  trainingArc: {
    marginTop: 8,
  },
  trainingTitle: {
    color: COLORS.textMuted,
    fontFamily: Fonts.sans,
    fontSize: 10,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 2,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    paddingBottom: 8,
    marginBottom: 12,
  },
  trainingItem: {
    backgroundColor: 'rgba(15, 23, 42, 0.5)',
    borderColor: COLORS.border,
    borderWidth: 1,
    padding: 12,
    borderRadius: 4,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 8,
  },
  trainingCheckbox: {
    width: 16,
    height: 16,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
  },
  trainingText: {
    color: COLORS.textSecondary,
    fontFamily: Fonts.mono,
    fontSize: 12,
  },
  footerSpacer: {
    flex: 1,
  },
  penaltyButton: {
    backgroundColor: COLORS.primaryDarker,
    borderColor: COLORS.borderPrimary,
    borderWidth: 1,
    borderRadius: 4,
    paddingVertical: 14,
    alignItems: 'center',
  },
  penaltyButtonText: {
    color: COLORS.primary,
    fontFamily: Fonts.sans,
    fontSize: 12,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  errorText: {
    color: COLORS.danger,
    textAlign: 'center',
    marginTop: 20,
    marginBottom: 20,
  },
  backButton: {
    backgroundColor: COLORS.surfaceHover,
    padding: 10,
    borderRadius: 4,
    alignItems: 'center',
  },
  backButtonText: {
    color: COLORS.textPrimary,
  },
});
