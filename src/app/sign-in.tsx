import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { supabase } from '@/lib/supabase';

const CODE_LENGTH = 6;

/**
 * Passwordless sign-in: email, then the 6-digit code from the email.
 * The same flow creates the account the first time. On success the root
 * layout swaps to the tabs.
 */
export default function SignInScreen() {
  const colors = useTheme();
  const [step, setStep] = useState<'email' | 'code'>('email');
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const address = email.trim();
  const canSubmit =
    !busy && (step === 'email' ? address.includes('@') : code.length === CODE_LENGTH);

  async function sendCode() {
    const { error } = await supabase.auth.signInWithOtp({ email: address });
    if (error) {
      setError(
        error.code === 'over_email_send_rate_limit'
          ? 'Please wait a minute before asking for another code.'
          : error.message,
      );
      return false;
    }
    return true;
  }

  async function submit() {
    if (!canSubmit) return;
    setBusy(true);
    setError('');
    setNotice('');
    if (step === 'email') {
      if (await sendCode()) setStep('code');
    } else {
      const { error } = await supabase.auth.verifyOtp({
        email: address,
        token: code,
        type: 'email',
      });
      if (error) {
        setError(
          error.code === 'otp_expired'
            ? 'That code is wrong or has expired. Check it, or send a new one.'
            : error.message,
        );
      }
    }
    setBusy(false);
  }

  async function resend() {
    if (busy) return;
    setBusy(true);
    setError('');
    if (await sendCode()) setNotice('New code sent.');
    setBusy(false);
  }

  const inputStyle = [
    styles.input,
    { borderColor: colors.line, backgroundColor: colors.surface, color: colors.text },
  ];

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: colors.background }]}>
      <KeyboardAvoidingView
        style={styles.screen}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Text style={[styles.title, { color: colors.text }]}>
            {step === 'email' ? 'Sign in' : 'Check your email'}
          </Text>
          <Text style={[styles.body, { color: colors.textSecondary }]}>
            {step === 'email'
              ? 'Enter your email and we will send you a code. No password needed.'
              : `We sent a ${CODE_LENGTH}-digit code to ${address}.`}
          </Text>

          {step === 'email' ? (
            <TextInput
              style={inputStyle}
              value={email}
              onChangeText={setEmail}
              placeholder="you@example.com"
              placeholderTextColor={colors.textSecondary}
              autoCapitalize="none"
              autoComplete="email"
              keyboardType="email-address"
              textContentType="emailAddress"
              onSubmitEditing={submit}
              accessibilityLabel="Email"
            />
          ) : (
            <TextInput
              style={[inputStyle, styles.codeInput]}
              value={code}
              onChangeText={(text) => setCode(text.replace(/\D/g, '').slice(0, CODE_LENGTH))}
              keyboardType="number-pad"
              autoComplete="one-time-code"
              textContentType="oneTimeCode"
              maxLength={CODE_LENGTH}
              autoFocus
              onSubmitEditing={submit}
              accessibilityLabel={`${CODE_LENGTH}-digit code`}
            />
          )}

          {error ? (
            <Text style={[styles.small, { color: colors.danger }]} accessibilityRole="alert">
              {error}
            </Text>
          ) : null}
          {notice ? <Text style={[styles.small, { color: colors.accent }]}>{notice}</Text> : null}

          <Pressable
            onPress={submit}
            disabled={!canSubmit}
            accessibilityRole="button"
            style={({ pressed }) => [
              styles.button,
              { backgroundColor: colors.accent, opacity: !canSubmit ? 0.5 : pressed ? 0.85 : 1 },
            ]}
          >
            <Text style={[styles.buttonText, { color: colors.onAccent }]}>
              {busy ? 'One moment' : step === 'email' ? 'Send code' : 'Sign in'}
            </Text>
          </Pressable>

          {step === 'code' ? (
            <View style={styles.links}>
              <Pressable onPress={resend} accessibilityRole="button" hitSlop={8}>
                <Text style={[styles.link, { color: colors.accent }]}>Send a new code</Text>
              </Pressable>
              <Pressable
                onPress={() => {
                  setStep('email');
                  setCode('');
                  setError('');
                  setNotice('');
                }}
                accessibilityRole="button"
                hitSlop={8}
              >
                <Text style={[styles.link, { color: colors.accent }]}>Use a different email</Text>
              </Pressable>
            </View>
          ) : null}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    gap: Spacing.md,
    padding: Spacing.lg,
    width: '100%',
    maxWidth: 480,
    alignSelf: 'center',
  },
  title: { fontSize: 28, fontWeight: '700' },
  body: { fontSize: 16, lineHeight: 22 },
  small: { fontSize: 14 },
  input: {
    borderWidth: 1,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md - 2,
    fontSize: 17,
  },
  codeInput: { fontSize: 28, letterSpacing: 8, textAlign: 'center' },
  button: { alignItems: 'center', borderRadius: Radius.md, paddingVertical: Spacing.md },
  buttonText: { fontSize: 17, fontWeight: '700' },
  links: { flexDirection: 'row', justifyContent: 'space-between' },
  link: { fontSize: 15, fontWeight: '600' },
});
