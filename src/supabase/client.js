import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || ''
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || ''

// Gracefully handle missing env vars (for local dev without Supabase)
export const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null

export const isSupabaseEnabled = !!supabase

// ─── Database helpers ─────────────────────────────────────────────────────────

export async function submitContact({ name, email, message }) {
  if (!supabase) {
    console.warn('[Supabase] Not configured — contact form submission skipped.')
    return { success: false, error: 'Supabase not configured' }
  }
  const { error } = await supabase
    .from('contact_messages')
    .insert([{ name, email, message, created_at: new Date().toISOString() }])
  return { success: !error, error: error?.message }
}

export async function saveHighScore(score, playerName = 'Anonymous') {
  if (!supabase) return
  await supabase
    .from('high_scores')
    .insert([{ score, player_name: playerName, created_at: new Date().toISOString() }])
}

export async function getTopScores(limit = 5) {
  if (!supabase) return []
  const { data } = await supabase
    .from('high_scores')
    .select('player_name, score, created_at')
    .order('score', { ascending: false })
    .limit(limit)
  return data || []
}
