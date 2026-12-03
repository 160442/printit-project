import type { ComponentProps } from 'react'

/** Checkmark of the success screen (Figma asset `checkmark.svg`, 20 × 20). Follows `currentColor`. */
export function CheckmarkIcon(props: ComponentProps<'svg'>) {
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
        d="M4.16602 10.0003L7.49935 13.3337L16.666 4.16699"
        stroke="currentColor"
        strokeWidth="1.33333"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
