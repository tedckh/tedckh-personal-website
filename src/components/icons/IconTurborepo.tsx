import React from "react";

type IconProps = React.SVGProps<SVGSVGElement>;

export const IconTurborepo = (props: IconProps) => (
  <svg {...props} viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
    <title>Turborepo</title>
    <circle cx="16" cy="16" r="14" fill="#EF4444" />
    <path
      fill="#fff"
      d="M10 16.2c0-3.4 2.6-6.2 6-6.2s6 2.8 6 6.2-2.6 6.2-6 6.2-6-2.8-6-6.2Zm2.3 0c0 2.1 1.6 3.8 3.7 3.8s3.7-1.7 3.7-3.8-1.6-3.8-3.7-3.8-3.7 1.7-3.7 3.8Z"
    />
    <path
      fill="#fff"
      d="M20.8 9.4c1.8 1.6 2.9 3.9 2.9 6.6 0 .4 0 .8-.1 1.2h2.4c.1-.6.1-1.2.1-1.8 0-4.4-2.2-8.2-5.5-10.4l.2 4.4Z"
    />
  </svg>
);
