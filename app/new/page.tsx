'use client'

import { useState, FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import { SceneBackground } from '@/components/SceneBackground'
import { OverlayPanel } from '@/components/OverlayPanel'
import { RetroButton } from '@/components/RetroButton'
import { useStore } from '@/store/useStore'
import {
  Department,
  CauseOfDeath,
  RevivalPotential,
  Idea,
  CAUSE_OF_DEATH_OPTIONS,
} from '@/types/idea'

const REVIVAL_POTENTIAL_OPTIONS: RevivalPotential[] = ['Niedrig', 'Mittel', 'Hoch']

export default function NewIdea() {
  const router = useRouter()
  const addIdea = useStore((state) => state.addIdea)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const [formData, setFormData] = useState<Partial<Idea>>({
    name: '',
    department: 'Marketing',
    causeOfDeath: 'Keine Ressourcen',
    causeDetails: '',
    rejectionDate: new Date().toISOString().split('T')[0],
    revivalPotential: 'Mittel',
    boardComment: '',
    status: 'archiviert',
  })

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const newErrors: Record<string, string> = {}

    if (!formData.name?.trim()) {
      newErrors.name = 'Name ist erforderlich'
    }
    if (!formData.department) {
      newErrors.department = 'Abteilung ist erforderlich'
    }
    if (!formData.causeOfDeath) {
      newErrors.causeOfDeath = 'Todesursache ist erforderlich'
    }
    if (!formData.rejectionDate) {
      newErrors.rejectionDate = 'Ablehnungsdatum ist erforderlich'
    }
    if (!formData.revivalPotential) {
      newErrors.revivalPotential = 'Wiederbelebungspotential ist erforderlich'
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    const newIdea: Idea = {
      id: Date.now().toString(),
      name: formData.name!,
      department: formData.department!,
      causeOfDeath: formData.causeOfDeath!,
      causeDetails: formData.causeDetails || '',
      rejectionDate: formData.rejectionDate!,
      revivalPotential: formData.revivalPotential!,
      boardComment: formData.boardComment || '',
      status: 'archiviert',
    }

    addIdea(newIdea)
    router.push('/reception')
  }

  return (
    <SceneBackground src="/scenes/ideas-archive.png" alt="Ideenarchiv">
      <div className="flex items-center justify-center min-h-screen p-4">
        <OverlayPanel className="max-w-4xl w-full max-h-[90vh] flex flex-col">
          <h1 className="text-3xl font-bold mb-4 uppercase text-center">
            Abgelehnte Idee archivieren
          </h1>

          <form onSubmit={handleSubmit} className="flex flex-col flex-1 min-h-0">
            <div className="flex-1 min-h-0 overflow-y-auto pr-1">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block mb-2 font-bold uppercase">
                    Name der Idee *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="retro-input w-full"
                    required
                  />
                  {errors.name && (
                    <p className="text-red-400 text-sm mt-1">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label className="block mb-2 font-bold uppercase">
                    Abteilung *
                  </label>
                  <select
                    value={formData.department}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        department: e.target.value as Department,
                      })
                    }
                    className="retro-input w-full"
                    required
                  >
                    <option value="Marketing">Marketing</option>
                    <option value="Produkt">Produkt</option>
                    <option value="Sales">Sales</option>
                  </select>
                  {errors.department && (
                    <p className="text-red-400 text-sm mt-1">
                      {errors.department}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block mb-2 font-bold uppercase">
                    Todesursache *
                  </label>
                  <select
                    value={formData.causeOfDeath}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        causeOfDeath: e.target.value as CauseOfDeath,
                      })
                    }
                    className="retro-input w-full"
                    required
                  >
                    {CAUSE_OF_DEATH_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.causeOfDeath && (
                    <p className="text-red-400 text-sm mt-1">
                      {errors.causeOfDeath}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block mb-2 font-bold uppercase">
                    Ablehnungsdatum *
                  </label>
                  <input
                    type="date"
                    value={formData.rejectionDate}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        rejectionDate: e.target.value,
                      })
                    }
                    className="retro-input w-full"
                    required
                  />
                  {errors.rejectionDate && (
                    <p className="text-red-400 text-sm mt-1">
                      {errors.rejectionDate}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block mb-2 font-bold uppercase">
                    Wiederbelebungspotential *
                  </label>
                  <select
                    value={formData.revivalPotential}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        revivalPotential: e.target.value as RevivalPotential,
                      })
                    }
                    className="retro-input w-full"
                    required
                  >
                    {REVIVAL_POTENTIAL_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.revivalPotential && (
                    <p className="text-red-400 text-sm mt-1">
                      {errors.revivalPotential}
                    </p>
                  )}
                </div>

                <div className="md:col-span-2">
                  <label className="block mb-2 font-bold uppercase">
                    Details zur Todesursache
                  </label>
                  <textarea
                    value={formData.causeDetails}
                    onChange={(e) =>
                      setFormData({ ...formData, causeDetails: e.target.value })
                    }
                    className="retro-input w-full min-h-[100px]"
                    rows={4}
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block mb-2 font-bold uppercase">
                    Kommentar des Boards
                  </label>
                  <textarea
                    value={formData.boardComment}
                    onChange={(e) =>
                      setFormData({ ...formData, boardComment: e.target.value })
                    }
                    className="retro-input w-full min-h-[100px]"
                    rows={4}
                  />
                </div>
              </div>
            </div>

            <div className="sticky bottom-0 mt-4 bg-morgue-dark/90 pt-4 border-t border-morgue-border">
              <div className="flex gap-4">
                <RetroButton variant="primary" type="submit" className="flex-1">
                  Idee archivieren
                </RetroButton>
                <RetroButton
                  type="button"
                  onClick={() => router.push('/reception')}
                  className="flex-1"
                >
                  Abbrechen
                </RetroButton>
              </div>
            </div>
          </form>
        </OverlayPanel>
      </div>
    </SceneBackground>
  )
}
