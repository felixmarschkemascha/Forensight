import React from 'react'

interface OverlayPanelProps {
  children: React.ReactNode
  className?: string
}

export const OverlayPanel: React.FC<OverlayPanelProps> = ({
  children,
  className = '',
}) => {
  return (
    <div className={`retro-panel ${className}`}>
      {children}
    </div>
  )
}
