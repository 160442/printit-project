import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { ArrowLeft } from 'lucide-react'
import { HomeBackdrop } from '@/features/home'
import { ROUTES } from '@/shared/lib/routes'
import { AnnouncementBar } from '@/shared/components/layout/AnnouncementBar'
import { BrandLogo } from '@/shared/components/layout/BrandLogo'
import { Container } from '@/shared/components/layout/Container'
import { HeaderControls } from '@/shared/components/layout/HeaderControls'
import { buttonVariants } from '@/shared/components/ui/buttonVariants'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/components/ui/card'
import { useTranslation } from '@/shared/hooks/useTranslation'

interface AuthLayoutProps {
  panel: { headline: string; highlight: string; desc: string }
  card: { title: string; desc: string }
  children: ReactNode
}

/** Split screen shared by the login and register pages. */
export function AuthLayout({ panel, card, children }: AuthLayoutProps) {
  const { t } = useTranslation()

  return (
    <div className="flex min-h-screen flex-col">
      <HomeBackdrop />

      <AnnouncementBar />

      <header className="border-b bg-card/95">
        <Container className="flex h-16 items-center justify-between gap-4">
          <Link to={ROUTES.home} aria-label={t.auth.backToHome}>
            <BrandLogo size="sm" animated />
          </Link>

          <div className="flex items-center gap-2">
            <HeaderControls />
            <Link
              to={ROUTES.home}
              aria-label={t.auth.backToHome}
              className={buttonVariants({ variant: 'ghost', size: 'sm' })}
            >
              <ArrowLeft className="rtl:rotate-180" />
              <span className="hidden sm:inline">{t.auth.backToHome}</span>
            </Link>
          </div>
        </Container>
      </header>

      <main className="flex flex-1 items-center justify-center p-4 sm:p-6 lg:py-12">
        <div className="grid w-full max-w-4xl items-stretch gap-6 lg:grid-cols-12">
          <aside className="surface-brand hidden flex-col justify-between rounded-2xl border p-8 lg:col-span-5 lg:flex">
            <div>
              <BrandLogo size="lg" onBrand />
              <h2 className="mt-8 text-balance text-2xl font-extrabold leading-snug">
                {panel.headline}
                <span className="mt-1 block text-primary">{panel.highlight}</span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {panel.desc}
              </p>
            </div>

            <ul className="flex flex-wrap gap-x-3 gap-y-1 border-t pt-6 text-xs text-muted-foreground">
              {t.auth.panelTags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </aside>

          <Card className="lg:col-span-7">
            <CardHeader>
              <CardTitle>{card.title}</CardTitle>
              <CardDescription>{card.desc}</CardDescription>
            </CardHeader>
            <CardContent>{children}</CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}