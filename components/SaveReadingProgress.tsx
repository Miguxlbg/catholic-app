'use client'

import { useEffect } from 'react'
import { supabase } from '@/lib/supabase'

export function SaveReadingProgress({ versionId, bookId, chapter, lastVerse }: { versionId: number; bookId: number; chapter: number; lastVerse?: number }) {
  useEffect(() => { const client = supabase; if (!client) return; client.auth.getUser().then(({ data }) => { if (!data.user) return; client.from('reading_progress').upsert({ user_id:data.user.id, version_id:versionId, book_id:bookId, chapter, last_verse:lastVerse ?? null, updated_at:new Date().toISOString() }, { onConflict:'user_id,version_id,book_id' }) }) }, [versionId, bookId, chapter, lastVerse])
  return null
}
