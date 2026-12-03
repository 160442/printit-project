import type { ComponentProps } from 'react'

/** Left arrow of the "Next" buttons (Figma asset `Icon.svg`, 20 × 20). */
export function ArrowLeftIcon(props: ComponentProps<'svg'>) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M15.8337 10H4.16699M9.16699 15L4.16699 10L9.16699 5"
        stroke="currentColor"
        strokeWidth="1.33333"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
