'use client'

import { useRouter, useParams } from 'next/navigation'
import { SceneBackground } from '@/components/SceneBackground'
import { OverlayPanel } from '@/components/OverlayPanel'
import { RetroButton } from '@/components/RetroButton'
import { useStore } from '@/store/useStore'

export default function IdeaDetailPage() {
  const params = useParams()
  const router = useRouter()
  const id = params.id as string
  const idea = useStore((state) => state.getIdeaById(id))
  const updateIdea = useStore((state) => state.updateIdea)

  if (!idea) {
    return (
      <SceneBackground src="/scenes/file.png" alt="Akte">
        <div className="flex items-center justify-center min-h-screen">
          <OverlayPanel>
            <p className="text-center text-xl">Idee nicht gefunden</p>
            <RetroButton
              onClick={() => router.push('/reception')}
              className="mt-4"
            >
              Zurück
            </RetroButton>
          </OverlayPanel>
        </div>
      </SceneBackground>
    )
  }

  const handleReanimate = () => {
    if (idea.status === 'archiviert') {
      updateIdea(id, { status: 'reanimiert' })
    }
  }

  const potentialColors = {
    Niedrig: 'text-red-400',
    Mittel: 'text-yellow-400',
    Hoch: 'text-green-400',
  }

  const statusColors = {
    archiviert: 'bg-gray-600',
    reanimiert: 'bg-green-600',
  }

  return (
    <SceneBackground src="/scenes/ideas-archive.png" alt="Ideenarchiv">
      <div className="flex items-center justify-center min-h-screen p-4">
        <OverlayPanel className="max-w-3xl w-full max-h-[90vh] flex flex-col">
          <div className="flex-1 min-h-0 overflow-y-auto pr-1 space-y-6">
            <div className="flex justify-between items-start">
              <h1 className="text-4xl font-bold uppercase">{idea.name}</h1>
              <span
                className={`px-4 py-2 text-sm font-bold uppercase ${statusColors[idea.status]}`}
              >
                {idea.status}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h2 className="text-xl font-bold uppercase mb-2 text-gray-400">
                  Abteilung
                </h2>
                <p className="text-lg">{idea.department}</p>
              </div>

              <div>
                <h2 className="text-xl font-bold uppercase mb-2 text-gray-400">
                  Todesursache
                </h2>
                <p className="text-lg">{idea.causeOfDeath}</p>
              </div>

              <div>
                <h2 className="text-xl font-bold uppercase mb-2 text-gray-400">
                  Ablehnungsdatum
                </h2>
                <p className="text-lg">
                  {new Date(idea.rejectionDate).toLocaleDateString('de-DE', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold uppercase mb-2 text-gray-400">
                  Wiederbelebungspotential
                </h2>
                <p className={`text-lg ${potentialColors[idea.revivalPotential]}`}>
                  {idea.revivalPotential}
                </p>
              </div>
            </div>

            {idea.causeDetails && (
              <div>
                <h2 className="text-xl font-bold uppercase mb-2 text-gray-400">
                  Details zur Todesursache
                </h2>
                <p className="text-lg whitespace-pre-wrap bg-morgue-dark p-4 border border-morgue-border">
                  {idea.causeDetails}
                </p>
              </div>
            )}

            {idea.boardComment && (
              <div>
                <h2 className="text-xl font-bold uppercase mb-2 text-gray-400">
                  Kommentar des Boards
                </h2>
                <p className="text-lg whitespace-pre-wrap bg-morgue-dark p-4 border border-morgue-border">
                  {idea.boardComment}
                </p>
              </div>
            )}

          </div>

          <div className="sticky bottom-0 mt-4 bg-morgue-dark/90 pt-4 border-t border-morgue-border">
            <div className="flex gap-4">
              <RetroButton
                variant="primary"
                onClick={handleReanimate}
                disabled={idea.status === 'reanimiert'}
                className="flex-1"
              >
                {idea.status === 'reanimiert'
                  ? 'Bereits reanimiert'
                  : 'Idee reanimieren'}
              </RetroButton>
              <RetroButton
                onClick={() => router.push(`/department/${idea.department}`)}
                className="flex-1"
              >
                Zurück
              </RetroButton>
            </div>
          </div>
        </OverlayPanel>
      </div>
    </SceneBackground>
  )
}
