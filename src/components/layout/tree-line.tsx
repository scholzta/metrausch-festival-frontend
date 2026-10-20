import type { SVGProps } from 'react'

/**
 * A line of trees on the horizon — firs and broadleaves in silhouette, the
 * far edge of the wood the festival is held in.
 */
export function TreeLine({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 1440 180"
      fill="none"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      // An SVG is a replaced element, so `width: auto` would take the
      // intrinsic width of the viewBox and stick out of the page. It has to
      // be told to fill its box, and to clip what does not fit.
      className={`w-full overflow-hidden ${className ?? ''}`}
      {...props}
    >
      {/* the far edge of the wood */}
      <g opacity="0.5">
        <path
          d="M40 180 90 52l50 128H40Zm78 0 42-96 42 96h-84Zm74 0 54-124 54 124h-108Z"
          fill="currentColor"
        />
        <path
          d="M1180 180 1226 66l46 114h-92Zm72 0 38-88 38 88h-76Zm66 0 50-116 50 116h-100Z"
          fill="currentColor"
        />
        <path
          d="M300 180c-8-38 6-70 42-74 38-4 56 24 50 74h-92Z"
          fill="currentColor"
        />
        <path
          d="M1010 180c-6-32 8-58 36-62 32-4 46 18 42 62h-78Z"
          fill="currentColor"
        />
      </g>

      {/* the near trees, closer and darker */}
      <g>
        <path
          d="M150 180 196 72l46 108h-92Zm34 0 38-86 38 86h-76Z"
          fill="currentColor"
        />
        <path
          d="M560 180c-10-46 8-84 50-88 44-4 64 30 56 88h-106Z"
          fill="currentColor"
        />
        <path
          d="M840 180 886 84l46 96h-92Zm30 0 34-78 34 78h-68Z"
          fill="currentColor"
        />
        <path
          d="M1300 180c-9-42 7-76 44-80 40-4 58 26 52 80h-96Z"
          fill="currentColor"
        />
      </g>

      {/* the near ground */}
      <path
        d="M0 180V158c120-16 220 10 340 2 120-8 210-24 330-16 120 8 200 30 320 24 120-6 200-26 320-18 60 4 90 12 130 8v22H0Z"
        fill="currentColor"
      />
    </svg>
  )
}
