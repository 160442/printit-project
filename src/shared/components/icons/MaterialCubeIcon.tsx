import type { ComponentProps } from 'react'

/** Cube / package icon of the material cards (Figma assets `Icon_1.svg` / `Icon_2.svg`, 20 × 20). Follows `currentColor`. */
export function MaterialCubeIcon(props: ComponentProps<'svg'>) {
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
        d="M2.5 5.83366V14.167L10 18.3337L17.5 14.167V5.83366L10 1.66699L2.5 5.83366ZM17.5 5.83366L13.5526 8.02664M10 18.3337V10.0003M2.5 5.83366L10 10.0003M10 10.0003L13.5526 8.02664M13.5526 8.02664L5.83333 4.16699M13.5526 8.02664L14.1667 8.33366"
        stroke="currentColor"
        strokeWidth="1.33333"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
