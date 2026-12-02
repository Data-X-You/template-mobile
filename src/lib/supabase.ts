import 'react-native-url-polyfill/auto';
import 'expo-sqlite/localStorage/install';

import { createClient } from '@supabase/supabase-js';

import type { Database } from './database.types';
import { supabaseEnv } from './env';

const { url, publishableKey } = supabaseEnv();

/**
 * The one Supabase client. Only the publishable key belongs in the app:
 * row-level security does the protecting, and anything that needs a secret
 * runs in an Edge Function.
 */
export const supabase = createClient<Database>(url, publishableKey, {
  auth: {
    storage: localStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
