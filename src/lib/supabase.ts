import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { APP_CONFIG, isSupabaseConfigured } from './env';

let supabaseClient: SupabaseClient | null = null;

/**
 * Lazy Supabase client initialization.
 * Returns null if Supabase environment variables are not provided,
 * falling back gracefully to client-side localStorage state.
 */
export const getSupabase = (): SupabaseClient | null => {
  if (supabaseClient) return supabaseClient;

  if (isSupabaseConfigured()) {
    try {
      supabaseClient = createClient(APP_CONFIG.supabaseUrl, APP_CONFIG.supabaseAnonKey, {
        auth: {
          persistSession: true,
          autoRefreshToken: true
        }
      });
      console.info('[Supabase] Initialized connection to:', APP_CONFIG.supabaseUrl);
    } catch (err) {
      console.warn('[Supabase] Failed to initialize client, using local memory fallback:', err);
      supabaseClient = null;
    }
  }

  return supabaseClient;
};
