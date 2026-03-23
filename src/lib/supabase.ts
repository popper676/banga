import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);

export interface Device {
  id: string;
  name: string;
  machine_id: string | null;
  remaining_sessions: number;
  activated: boolean;
  created_at: number;
  last_seen: number | null;
}

export interface Session {
  id: string;
  created_at: number;
  files: string[];
}

export interface Settings {
  id: string;
  otp: string | null;
  generated_at: number | null;
  remaining_sessions: number;
  updated_at: number | null;
}
