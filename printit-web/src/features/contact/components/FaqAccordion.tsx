import { useState } from 'react'
import { Plus } from 'lucide-react'
import { Reveal } from '@/features/home/components/Reveal'
import { usePageText } from '@/shared/i18n/pages'
import { cn } from '@/shared/lib/utils'

export function FaqAccordion() {
  const { contact } = usePageText()
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section aria-labelledby="contact-faq-title">
      <Reveal>
        <h2 id="contact-faq-title" className="mb-4 text-2xl font-extrabold sm:text-3xl">
          {contact.faqTitle}
        </h2>
      </Reveal>

      <ul>
        {contact.faq.map((item, index) => {
          const open = openIndex === index

          return (
            <li key={index}>
              <Reveal delay={index * 80}>
                <div
                  className={cn(
                    'rounded-lg border border-transparent border-b-border transition duration-300',
                    'hover:border-highlight/40 hover:bg-card hover:shadow-md',
                    open && 'bg-card shadow-md',
                  )}
                >
                  <h3>
                    <button
                      type="button"
                      id={`faq-button-${index}`}
                      aria-expanded={open}
                      aria-controls={`faq-panel-${index}`}
                      onClick={() => setOpenIndex(open ? null : index)}
                      className="group flex w-full cursor-pointer items-center justify-between gap-4 rounded-lg px-3 py-4 text-start text-sm font-bold outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {item.q}
                      <Plus
                        aria-hidden="true"
                        className={cn(
                          'size-4 shrink-0 transition-transform duration-300 group-hover:scale-125',
                          open && 'rotate-45',
                        )}
                      />
                    </button>
                  </h3>

                  {/* grid rows 0fr → 1fr animates the height smoothly */}
                  <div
                    id={`faq-panel-${index}`}
                    role="region"
                    aria-labelledby={`faq-button-${index}`}
                    inert={!open}
                    className={cn(
                      'grid transition-all duration-300 ease-out motion-reduce:transition-none',
                      open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="px-3 pb-4 text-sm leading-relaxed text-muted-foreground">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </li>
          )
        })}
      </ul>
    </section>
  )
}