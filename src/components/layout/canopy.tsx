import type { SVGProps } from 'react'

/**
 * Leaves and a bough hanging over the top of the page, as though the
 * canopy closes in overhead.
 */
export function Canopy({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 1440 120"
      fill="none"
      preserveAspectRatio="xMidYMin slice"
      aria-hidden="true"
      // An SVG is a replaced element, so `width: auto` would take the
      // intrinsic width of the viewBox and stick out of the page. It has to
      // be told to fill its box, and to clip what does not fit.
      className={`w-full overflow-hidden ${className ?? ''}`}
      {...props}
    >
      {/* boughs reaching in from both sides */}
      <path
        d="M0 0c120 6 190 26 250 58"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d="M1440 0c-130 8-205 30-268 66"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d="M0 0c60 14 92 34 118 62M1440 0c-66 16-100 38-128 68"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.35"
      />

      {/* leaves on the boughs */}
      <path
        d="M74 10c-16-4-24-13-24-24 15-1 24 8 24 24ZM118 24c-16-3-25-12-25-23 15-1 25 8 25 23ZM168 40c-15-3-24-11-24-22 14-1 24 7 24 22ZM214 56c-14-2-23-10-23-20 13-1 23 6 23 20ZM250 68c-13-2-21-9-21-18 12-1 21 5 21 18Z"
        fill="currentColor"
        opacity="0.75"
      />
      <path
        d="M1366 12c16-4 24-13 24-24-15-1-24 8-24 24ZM1322 28c16-3 25-12 25-23-15-1-25 8-25 23ZM1272 44c15-3 24-11 24-22-14-1-24 7-24 22ZM1226 60c14-2 23-10 23-20-13-1-23 6-23 20ZM1190 74c13-2 21-9 21-18-12-1-21 5-21 18Z"
        fill="currentColor"
        opacity="0.75"
      />

      {/* a scatter of leaves falling into the frame */}
      <path
        d="M300 14c-11-3-17-9-17-16 10-1 17 5 17 16ZM520 8c-10-2-16-8-16-14 10 0 16 5 16 14ZM900 16c-10-3-16-9-16-16 10-1 16 5 16 16ZM1140 10c-11-3-17-9-17-16 10-1 17 5 17 16Z"
        fill="currentColor"
        opacity="0.4"
      />
    </svg>
  )
}
