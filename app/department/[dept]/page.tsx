'use client'

import { useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { SceneBackground } from '@/components/SceneBackground'
import { RetroButton } from '@/components/RetroButton'
import { DrawerCard } from '@/components/DrawerCard'
import { OverlayPanel } from '@/components/OverlayPanel'
import { useStore } from '@/store/useStore'
import { CAUSE_OF_DEATH_OPTIONS, Department } from '@/types/idea'

export default function DepartmentPage() {
  const params = useParams()
  const router = useRouter()
  const department = params.dept as Department
  const getIdeasByDepartment = useStore((state) => state.getIdeasByDepartment)
  const ideas = getIdeasByDepartment(department)
  const [selectedCause, setSelectedCause] = useState<string>('Alle')

  const enableCauseFilter = department === 'Produkt'

  const filteredIdeas =
    enableCauseFilter && selectedCause !== 'Alle'
      ? ideas.filter((idea) => idea.causeOfDeath === selectedCause)
      : ideas

  const departmentNames: Record<Department, string> = {
    Marketing: 'Marketing',
    Produkt: 'Produkt',
    Sales: 'Sales',
  }

  return (
    <SceneBackground src="/scenes/drawers.png" alt="Schachtraum">
      <div className="min-h-screen p-8">
        <div className="max-w-7xl mx-auto">
          <OverlayPanel className="mb-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <h1 className="text-4xl font-bold uppercase">
                Schachtraum: {departmentNames[department]}
              </h1>
              <div className="flex flex-col gap-2 md:flex-row md:items-center md:gap-4">
                {enableCauseFilter && (
                  <>
                    <label className="text-sm font-bold uppercase text-gray-300">
                      Todesursache filtern
                    </label>
                    <select
                      value={selectedCause}
                      onChange={(e) => setSelectedCause(e.target.value)}
                      className="retro-input min-w-[220px]"
                    >
                      <option value="Alle">Alle Todesursachen</option>
                      {CAUSE_OF_DEATH_OPTIONS.map((cause) => (
                        <option key={cause} value={cause}>
                          {cause}
                        </option>
                      ))}
                    </select>
                  </>
                )}
                <RetroButton onClick={() => router.push('/reception')}>
                  Zurück
                </RetroButton>
              </div>
            </div>
          </OverlayPanel>

          {filteredIdeas.length === 0 ? (
            <OverlayPanel>
              <p className="text-center text-gray-400 text-xl">
                Keine Ideen mit dieser Todesursache gefunden.
              </p>
            </OverlayPanel>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredIdeas.map((idea) => (
                <DrawerCard key={idea.id} idea={idea} />
              ))}
            </div>
          )}
        </div>
      </div>
    </SceneBackground>
  )
}
