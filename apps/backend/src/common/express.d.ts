import type { SupabaseClient } from '@supabase/supabase-js';

declare global {
  namespace Express {
    interface Request {
      /** Supabase client scoped to the logged-in admin's access token, attached by AdminGuard. */
      supabase?: SupabaseClient;
    }
  }
}
