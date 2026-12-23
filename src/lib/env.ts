/**
 * Maison Yasmeen Farhan — Environment & Integrations Configuration
 * Handles both development demo sandboxing and live production services.
 */

const getEnv = (key: string, fallback: string = ''): string => {
  const metaEnv = typeof import.meta !== 'undefined' ? (import.meta as Record<string, any>).env : undefined;
  if (metaEnv) {
    if (metaEnv[key] !== undefined && metaEnv[key] !== '') return String(metaEnv[key]);
    if (metaEnv[`VITE_${key}`] !== undefined && metaEnv[`VITE_${key}`] !== '') return String(metaEnv[`VITE_${key}`]);
    if (metaEnv[`NEXT_PUBLIC_${key}`] !== undefined && metaEnv[`NEXT_PUBLIC_${key}`] !== '') return String(metaEnv[`NEXT_PUBLIC_${key}`]);
  }
  const procEnv = typeof process !== 'undefined' ? (process as Record<string, any>).env : undefined;
  if (procEnv) {
    if (procEnv[key] !== undefined && procEnv[key] !== '') return String(procEnv[key]);
    if (procEnv[`VITE_${key}`] !== undefined && procEnv[`VITE_${key}`] !== '') return String(procEnv[`VITE_${key}`]);
    if (procEnv[`NEXT_PUBLIC_${key}`] !== undefined && procEnv[`NEXT_PUBLIC_${key}`] !== '') return String(procEnv[`NEXT_PUBLIC_${key}`]);
  }
  return fallback;
};

export const APP_CONFIG = {
  // Demo Mode: true allows free zero-cost simulation for client testing
  isDemoMode: getEnv('DEMO_MODE', 'true') === 'true',

  // Administrative Notifications
  adminInquiryEmail: getEnv('ADMIN_INQUIRY_EMAIL', 'ta5877286@gmail.com'),
  emailFrom: getEnv('EMAIL_FROM', 'atelier@yasmeenfarhan.com'),
  emailProviderApiKey: getEnv('EMAIL_PROVIDER_API_KEY', ''),

  // Supabase Persistence
  supabaseUrl: getEnv('NEXT_PUBLIC_SUPABASE_URL', '') || getEnv('SUPABASE_URL', ''),
  supabaseAnonKey: getEnv('NEXT_PUBLIC_SUPABASE_ANON_KEY', '') || getEnv('SUPABASE_ANON_KEY', ''),
  supabaseServiceRoleKey: getEnv('SUPABASE_SERVICE_ROLE_KEY', ''),

  // Public Site Details
  siteUrl: getEnv('NEXT_PUBLIC_SITE_URL', 'https://yasmeenfarhan.com') || getEnv('SITE_URL', 'https://yasmeenfarhan.com'),

  // Gemini / AI Key
  geminiApiKey: getEnv('GEMINI_API_KEY', '')
};

export const isSupabaseConfigured = (): boolean => {
  return Boolean(APP_CONFIG.supabaseUrl && APP_CONFIG.supabaseAnonKey);
};

export const isEmailProviderConfigured = (): boolean => {
  return Boolean(APP_CONFIG.emailProviderApiKey);
};
