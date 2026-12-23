import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://jsfhvobhmqxixojwvccw.supabase.co'

const supabasePublishableKey = 'sb_publishable_tnJherJkKjMEh7YtnS_ANQ_YL9Od96n'

export const supabase = createClient(
  supabaseUrl,
  supabasePublishableKey,
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    },
  }
)
