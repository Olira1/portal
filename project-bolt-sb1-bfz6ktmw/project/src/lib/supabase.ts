import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Profile {
  id: string;
  email: string;
  role: 'admin' | 'student';
  full_name: string;
  created_at: string;
}

export interface Phase {
  id: string;
  title: string;
  description: string;
  order_index: number;
  created_at: string;
}

export interface Week {
  id: string;
  phase_id: string;
  title: string;
  description: string;
  order_index: number;
  created_at: string;
}

export interface Material {
  id: string;
  week_id: string;
  title: string;
  type: 'video' | 'pdf' | 'reading' | 'assignment' | 'quiz';
  content_url: string;
  description: string;
  order_index: number;
  created_at: string;
}

export interface StudentProgress {
  id: string;
  user_id: string;
  material_id: string;
  completed: boolean;
  completed_at: string | null;
  created_at: string;
}
