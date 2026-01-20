import React from 'react'

interface RetroButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary'
  children: React.ReactNode
}

export const RetroButton: React.FC<RetroButtonProps> = ({
  variant = 'secondary',
  children,
  className = '',
  ...props
}) => {
  const baseClasses = variant === 'primary' ? 'retro-button-primary' : 'retro-button'
  
  return (
    <button className={`${baseClasses} ${className}`} {...props}>
      {children}
    </button>
  )
}
