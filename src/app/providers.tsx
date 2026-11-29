import type { ReactNode } from 'react'
import { BrowserRouter } from 'react-router'
import { useSessionRestore } from '@/features/auth'

export function AppProviders({ children }: { children: ReactNode }) {
  useSessionRestore()
  return <BrowserRouter>{children}</BrowserRouter>
}
