'use client'

import { useEffect } from 'react'
import { useStore } from '@/store/useStore'

export const StoreInitializer = () => {
  const initialize = useStore((state) => state.initialize)

  useEffect(() => {
    initialize()
  }, [initialize])

  return null
}
