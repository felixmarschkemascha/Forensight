'use client'

import React from 'react'
import Link from 'next/link'
import { Department } from '@/types/idea'

interface DoorConfig {
  department: Department
  label: string
  position: { top: string; left: string; width: string; height: string }
}

const doorConfigs: DoorConfig[] = [
  {
    department: 'Marketing',
    label: 'MARKETING',
    position: { top: '30%', left: '15%', width: '20%', height: '40%' },
  },
  {
    department: 'Produkt',
    label: 'PRODUKT',
    position: { top: '30%', left: '40%', width: '20%', height: '40%' },
  },
  {
    department: 'Sales',
    label: 'SALES',
    position: { top: '30%', left: '65%', width: '20%', height: '40%' },
  },
]

export const DoorHotspots: React.FC = () => {
  return (
    <>
      {doorConfigs.map((door) => (
        <Link
          key={door.department}
          href={`/department/${door.department}`}
          className="absolute cursor-pointer group transition-all duration-200"
          style={door.position}
        >
          {/* Äußerer Rahmen (dunkles Blau-Grau/Schwarz) */}
          <div className="absolute inset-0 bg-[#1a2332] border-2 border-[#0d1117] shadow-outset">
            {/* Innerer Rahmen (dunkles Blau/Teal) */}
            <div className="absolute inset-1 bg-[#2d3a4d] border border-[#1a2332]">
              {/* Haupttür-Panel (Sage Green/Teal) */}
              <div className="absolute inset-2 bg-[#6b8e7f] border border-[#5a7a6b] shadow-inset group-hover:bg-[#7a9e8f] transition-colors">
                {/* Körnige Textur-Effekt */}
                <div className="absolute inset-0 opacity-20" style={{
                  backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.1) 2px, rgba(0,0,0,0.1) 4px)',
                }}></div>
                
                {/* L-förmiger Türgriff (helles Gelb/Beige) */}
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  {/* Vertikaler Teil des Griffs */}
                  <div className="w-2 h-6 bg-[#d4c5a9] border border-[#c4b599] shadow-outset" style={{
                    boxShadow: 'inset -1px -1px 0 rgba(0,0,0,0.3), 2px 2px 0 rgba(0,0,0,0.5)'
                  }}></div>
                  {/* Horizontaler Teil des Griffs */}
                  <div className="absolute top-0 -left-2 w-4 h-2 bg-[#d4c5a9] border border-[#c4b599] shadow-outset" style={{
                    boxShadow: 'inset -1px -1px 0 rgba(0,0,0,0.3), 2px 2px 0 rgba(0,0,0,0.5)'
                  }}></div>
                  {/* Schatten des Griffs */}
                  <div className="absolute top-1 -left-3 w-4 h-2 bg-[#1a2332]/50 blur-sm"></div>
                </div>
                
                {/* Tür-Label */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center px-4">
                    <div className="text-white font-bold text-sm md:text-base uppercase tracking-wider drop-shadow-[2px_2px_4px_rgba(0,0,0,0.9)]">
                      {door.label}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Hover-Effekt: Subtiles Leuchten */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            <div className="absolute inset-0 border-2 border-[#8b9e7f]/50 shadow-[0_0_15px_rgba(107,142,127,0.4)]"></div>
          </div>
        </Link>
      ))}
    </>
  )
}
