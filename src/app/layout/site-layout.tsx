import { Outlet } from 'react-router'

/** Bare page wrapper (no header / footer). */
export function SiteLayout() {
  return (
    <main className="min-h-screen bg-[#f2f4fa]">
      <Outlet />
    </main>
  )
}
