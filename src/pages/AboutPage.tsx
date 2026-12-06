import { HomeBackdrop } from '@/features/home'
import { Reveal } from '@/features/home/components/Reveal'
import { Container } from '@/shared/components/layout/Container'
import { usePageText } from '@/shared/i18n/pages'

export function AboutPage() {
  const { about } = usePageText()

  return (
    <>
      <HomeBackdrop />

      <Container className="grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-2 lg:gap-14">
        <div className="space-y-6">
          <Reveal className="space-y-3">
            <p className="text-xs font-medium text-muted-foreground sm:text-sm">{about.eyebrow}</p>
            <h1 className="text-4xl font-extrabold leading-snug sm:text-5xl">
              {about.line1}
              <br />
              {about.line2}
            </h1>
          </Reveal>

          <Reveal delay={120} className="space-y-4 text-sm leading-loose text-muted-foreground">
            <p>{about.question}</p>
            <p>{about.story}</p>
          </Reveal>

          <Reveal delay={240}>
            <div className="group w-fit space-y-1">
              <p className="text-xl font-extrabold transition-colors duration-300 group-hover:text-highlight sm:text-2xl">
                <bdi dir="ltr">{about.slogan}</bdi>
              </p>
              <p className="text-xs text-muted-foreground">{about.sloganSub}</p>
              <span
                aria-hidden="true"
                className="block h-1 w-0 rounded-full bg-primary transition-all duration-500 group-hover:w-full"
              />
            </div>
          </Reveal>
        </div>

        <Reveal delay={160}>
          <figure className="group overflow-hidden rounded-2xl border border-transparent shadow-xs transition duration-500 ease-out hover:-translate-y-2 hover:border-primary hover:shadow-2xl motion-reduce:transition-none">
            <img
              src="/images/about/story.svg"
              alt={about.imageAlt}
              width={625}
              height={500}
              loading="lazy"
              decoding="async"
              className="aspect-[25/20] w-full object-cover transition duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
            />
          </figure>
        </Reveal>
      </Container>
    </>
  )
}