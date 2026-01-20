import React from 'react'
import { Idea } from '@/types/idea'
import Link from 'next/link'

interface DrawerCardProps {
  idea: Idea
}

export const DrawerCard: React.FC<DrawerCardProps> = ({ idea }) => {
  const statusColors = {
    archiviert: 'bg-gray-600',
    reanimiert: 'bg-green-600',
  }

  const potentialColors = {
    Niedrig: 'text-red-400',
    Mittel: 'text-yellow-400',
    Hoch: 'text-green-400',
  }

  return (
    <Link href={`/idea/${idea.id}`}>
      <div className="retro-card h-full">
        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-start">
            <h3 className="font-bold text-lg uppercase">{idea.name}</h3>
            <span
              className={`px-2 py-1 text-xs font-bold uppercase ${statusColors[idea.status]}`}
            >
              {idea.status}
            </span>
          </div>
          
          <div className="text-sm space-y-1">
            <p>
              <span className="text-gray-400">Todesursache:</span>{' '}
              {idea.causeOfDeath}
            </p>
            <p>
              <span className="text-gray-400">Potential:</span>{' '}
              <span className={potentialColors[idea.revivalPotential]}>
                {idea.revivalPotential}
              </span>
            </p>
            <p className="text-gray-400 text-xs">
              {new Date(idea.rejectionDate).toLocaleDateString('de-DE')}
            </p>
          </div>
        </div>
      </div>
    </Link>
  )
}
