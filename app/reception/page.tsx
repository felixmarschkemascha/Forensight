'use client'

import { useRouter } from 'next/navigation'
import { SceneBackground } from '@/components/SceneBackground'
import { RetroButton } from '@/components/RetroButton'
import { DoorHotspots } from '@/components/DoorHotspots'

export default function Reception() {
  const router = useRouter()

  return (
    <SceneBackground src="/scenes/reception.png" alt="Rezeption">
      <DoorHotspots />

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-4">
        <RetroButton onClick={() => router.push('/new')}>
          Idee anlegen
        </RetroButton>
        <RetroButton onClick={() => router.push('/search')}>
          Suchen
        </RetroButton>
        <RetroButton onClick={() => router.push('/')}>
          Zurück
        </RetroButton>
      </div>
    </SceneBackground>
  )
}
