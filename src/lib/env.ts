/**
 * Environment values, checked at startup.
 *
 * There are no defaults and no fallbacks: a missing value crashes with the
 * variable's name, the cheapest possible time to find out. Never add a
 * default to make an error go away.
 *
 * EXPO_PUBLIC_* values must be read with their full literal names
 * (process.env.EXPO_PUBLIC_X) so Expo can inline them into the bundle.
 * They are public: never put a secret in one.
 */

export function requireEnv(name: string, value: string | undefined): string {
  if (value === undefined || value.trim() === '') {
    throw new Error(
      `Required environment variable ${name} is not set. Copy .env.example to .env.local and fill it in.`,
    );
  }
  return value;
}

export function supabaseEnv() {
  return {
    url: requireEnv('EXPO_PUBLIC_SUPABASE_URL', process.env.EXPO_PUBLIC_SUPABASE_URL),
    publishableKey: requireEnv(
      'EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY',
      process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    ),
  };
}
