'use client'

import PageTransition from '@/components/PageTransition'
import RouteProgressBar from '@/components/RouteProgressBar'
import ViewTransitions from '@/components/ViewTransitions'
import Analytics from '@/components/Analytics'
import StructuredData from '@/components/StructuredData'
import { usePerformanceOptimizations, useViewTransitions } from '@/hooks/usePerformanceOptimizations'

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode
}) {
  usePerformanceOptimizations()
  useViewTransitions()
  return (
    <>
      <Analytics />
      <StructuredData type="organization" />
      <StructuredData type="website" />
      <ViewTransitions />
      <RouteProgressBar />
      <PageTransition>
        {children}
      </PageTransition>
    </>
  )
}
