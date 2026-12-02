import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useSession } from '@/lib/session';
import { supabase } from '@/lib/supabase';

export default function AccountScreen() {
  const colors = useTheme();
  const { session } = useSession();

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <Text style={[styles.label, { color: colors.textSecondary }]}>Signed in as</Text>
      <Text style={[styles.email, { color: colors.text }]}>{session?.user.email}</Text>
      <Pressable
        accessibilityRole="button"
        onPress={() => supabase.auth.signOut()}
        style={({ pressed }) => [
          styles.button,
          { borderColor: colors.line, opacity: pressed ? 0.7 : 1 },
        ]}
      >
        <Text style={[styles.buttonText, { color: colors.text }]}>Sign out</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, justifyContent: 'center', gap: Spacing.sm, paddingHorizontal: Spacing.lg },
  label: { fontSize: 14 },
  email: { fontSize: 18, fontWeight: '600', marginBottom: Spacing.md },
  button: {
    alignItems: 'center',
    borderRadius: Radius.md,
    borderWidth: 1,
    paddingVertical: Spacing.md - 2,
  },
  buttonText: { fontSize: 16, fontWeight: '600' },
});
