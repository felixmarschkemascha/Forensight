'use client'

import { useRouter } from 'next/navigation'
import { SceneBackground } from '@/components/SceneBackground'
import { RetroButton } from '@/components/RetroButton'

export default function Home() {
  const router = useRouter()

  return (
    <SceneBackground src="/scenes/home.png" alt="Forensight Home">
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h1 className="text-6xl font-bold mb-8 text-white drop-shadow-[0_0_10px_rgba(0,0,0,0.8)] uppercase tracking-wider">
            Forensight
          </h1>
          <p className="text-2xl md:text-3xl font-semibold mb-8 text-white tracking-wide drop-shadow-[0_0_12px_rgba(0,0,0,0.85)]">
            Das Leichenschauhaus der Ideen
          </p>
          <RetroButton
            variant="primary"
            onClick={() => router.push('/reception')}
            className="text-2xl px-12 py-6"
          >
            Forensight betreten
          </RetroButton>
        </div>
      </div>
    </SceneBackground>
  )
}
