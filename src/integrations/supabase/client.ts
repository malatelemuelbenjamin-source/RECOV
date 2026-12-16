import { createClient, type SupabaseClient } from '@supabase/supabase-js';

/**
 * Browser-only Supabase client.
 *
 * Only the public/publishable (anon) key belongs here. A secret or service-role
 * key must never be exposed through a VITE_ variable. Phase 0 does not call a
 * live backend; the client is created only when both values are present.
 */
const rawUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
const rawPublishableKey =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim() ||
  import.meta.env.VITE_SUPABASE_ANON_KEY?.trim();

function isHttpUrl(value: string | undefined): value is string {
  if (!value) {
    return false;
  }

  try {
    const parsed = new URL(value);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

const validUrl = isHttpUrl(rawUrl) ? rawUrl : null;
const validPublishableKey = rawPublishableKey ? rawPublishableKey : null;

export const supabaseConfig = {
  url: validUrl,
  publishableKey: validPublishableKey,
  isConfigured: Boolean(validUrl && validPublishableKey),
} as const;

let browserClient: SupabaseClient | null = null;

/**
 * Return a shared browser client, or null when the environment is not set up.
 * Callers must handle the null case and must not pretend a backend is connected.
 */
export function getSupabaseClient(): SupabaseClient | null {
  if (!validUrl || !validPublishableKey) {
    return null;
  }

  if (!browserClient) {
    browserClient = createClient(validUrl, validPublishableKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
        flowType: 'pkce',
      },
    });
  }

  return browserClient;
}
