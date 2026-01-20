'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { SceneBackground } from '@/components/SceneBackground'
import { OverlayPanel } from '@/components/OverlayPanel'
import { RetroButton } from '@/components/RetroButton'
import { useStore } from '@/store/useStore'

export default function SearchPage() {
  const router = useRouter()
  const ideas = useStore((state) => state.ideas)
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    const archived = ideas.filter((idea) => idea.status === 'archiviert')
    if (!term) return archived
    return archived.filter((idea) => {
      return (
        idea.name.toLowerCase().includes(term) ||
        idea.department.toLowerCase().includes(term) ||
        idea.causeOfDeath.toLowerCase().includes(term)
      )
    })
  }, [ideas, query])

  return (
    <SceneBackground src="/scenes/reception.png" alt="Suche">
      <div className="flex items-center justify-center min-h-screen p-4">
        <OverlayPanel className="max-w-5xl w-full">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <h1 className="text-3xl font-bold uppercase">Archivsuche</h1>
            <div className="flex gap-3">
              <RetroButton onClick={() => router.push('/reception')}>
                Zurück
              </RetroButton>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 md:flex-row md:items-center md:gap-4">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Nach Namen, Abteilung oder Todesursache suchen..."
              className="retro-input flex-1"
              autoFocus
            />
            <RetroButton onClick={() => setQuery('')}>Zurücksetzen</RetroButton>
          </div>

          <div className="mt-6 max-h-[55vh] overflow-y-auto space-y-2">
            {filtered.length === 0 ? (
              <p className="text-gray-300 text-sm">
                Keine archivierten Ideen gefunden.
              </p>
            ) : (
              filtered.map((idea) => (
                <Link
                  key={idea.id}
                  href={`/idea/${idea.id}`}
                  className="block rounded-md border border-gray-700 bg-gray-900/70 px-4 py-3 hover:border-gray-500 transition"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <div>
                      <p className="font-bold uppercase">{idea.name}</p>
                      <p className="text-xs text-gray-300">
                        {idea.department} • {idea.causeOfDeath}
                      </p>
                    </div>
                    <span className="text-xs uppercase text-gray-400">
                      archiviert
                    </span>
                  </div>
                </Link>
              ))
            )}
          </div>
        </OverlayPanel>
      </div>
    </SceneBackground>
  )
}

