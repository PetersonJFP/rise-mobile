import { Stack } from 'expo-router';
import { View, StyleSheet, StatusBar } from 'react-native';
import { SystemPopup } from '@/components/ui/SystemPopup';
import { COLORS } from '@/constants/theme';
import { AnimatedSplashOverlay } from '@/components/animated-icon';

export default function RootLayout() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.surfaceLight} />
      <AnimatedSplashOverlay />
      
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: COLORS.background } }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen 
          name="boss-fight/[id]" 
          options={{ 
            presentation: 'modal', 
            animation: 'slide_from_bottom' 
          }} 
        />
      </Stack>

      {/* Global System Popup overlay */}
      <SystemPopup />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
});
