import { StyleSheet, Text, View } from 'react-native';

import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function HomeScreen() {
  const colors = useTheme();

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.accent }]}>My App</Text>
      <Text style={[styles.body, { color: colors.textSecondary }]}>
        Started from the Data X You mobile template. Edit src/app/(tabs)/index.tsx to begin.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, justifyContent: 'center', gap: Spacing.sm, paddingHorizontal: Spacing.lg },
  title: { fontSize: 32, fontWeight: '700' },
  body: { fontSize: 16, lineHeight: 22 },
});
