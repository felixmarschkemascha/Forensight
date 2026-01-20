'use client'

import React, { useState } from 'react'
import Image from 'next/image'

interface SceneBackgroundProps {
  src: string
  alt: string
  children?: React.ReactNode
}

export const SceneBackground: React.FC<SceneBackgroundProps> = ({
  src,
  alt,
  children,
}) => {
  const [imageError, setImageError] = useState(false)

  return (
    <div className="fixed inset-0 w-full h-full overflow-hidden bg-morgue-darker">
      <div className="absolute inset-0">
        {!imageError ? (
          <Image
            src={src}
            alt={alt}
            fill
            className="object-cover"
            priority
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full bg-morgue-dark flex items-center justify-center">
            <div className="text-center text-morgue-text/50">
              <p className="text-xl uppercase">Bild nicht gefunden</p>
              <p className="text-sm mt-2">{src}</p>
            </div>
          </div>
        )}
      </div>
      <div className="relative z-10 w-full h-full">{children}</div>
    </div>
  )
}
