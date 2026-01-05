'use client'

import { ReactNode } from 'react'

interface PageTransitionProps {
  children: ReactNode
}

export default function PageTransition({ children }: PageTransitionProps) {
  // For static export, animations are disabled to prevent build errors
  // Framer Motion doesn't work well with static export
  return <>{children}</>
}