import React from "react";

type IconProps = React.SVGProps<SVGSVGElement>;

export const IconVite = (props: IconProps) => (
  <svg {...props} viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
    <title>Vite</title>
    <path
      d="M29.88 6.14 16.66 29.32a.74.74 0 0 1-1.32 0L2.12 6.14A.74.74 0 0 1 3 5.05l13 2.34 13-2.34a.74.74 0 0 1 .88 1.09Z"
      fill="#41D1FF"
    />
    <path
      d="M22.26 2.1 16.4 3.16 10.5 2.1a.2.2 0 0 0-.23.24l1.5 10.26a.2.2 0 0 0 .24.16l3.7-.84 3.7.84a.2.2 0 0 0 .24-.16L21 2.34a.2.2 0 0 0-.24-.24Z"
      fill="#FFD62E"
    />
    <path
      d="m16.95 13.47 4.08-.8-7.36 16.3a.3.3 0 0 1-.56-.07l1.4-8.56-2.86.56a.3.3 0 0 1-.32-.4l3.3-7.3Z"
      fill="#BD34FE"
    />
  </svg>
);
