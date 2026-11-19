/**
 * Cliente Supabase para o Frontend
 * 
 * ATENÇÃO DE SEGURANÇA:
 * - Apenas a chave pública anon deve ser consumida aqui via VITE_SUPABASE_ANON_KEY.
 * - NUNCA importe ou use a chave service_role no código do cliente.
 */

export const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || '';
export const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured = Boolean(
  SUPABASE_URL && 
  SUPABASE_ANON_KEY && 
  !SUPABASE_URL.includes('sua-url-supabase')
);
