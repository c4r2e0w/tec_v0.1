/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useMemo } from 'react'
import { supabase } from '../lib/supabaseClient'

const SupabaseContext = createContext(null)

export function SupabaseProvider({ children }) {
  const value = useMemo(() => ({ supabase }), [])
  return <SupabaseContext.Provider value={value}>{children}</SupabaseContext.Provider>
}

export function useSupabase() {
  const ctx = useContext(SupabaseContext)
  if (!ctx) throw new Error('useSupabase must be used within SupabaseProvider')
  return ctx.supabase
}
