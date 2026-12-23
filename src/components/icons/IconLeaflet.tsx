import React from "react";

type IconProps = React.SVGProps<SVGSVGElement>;

export const IconLeaflet = (props: IconProps) => (
  <svg {...props} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <title>Leaflet</title>
    <path
      fill="#199900"
      d="M17.84 2.23C15.54.7 12.64.2 9.98.86A9.94 9.94 0 0 0 3.2 8.3a10.2 10.2 0 0 0 1.84 8.5c.3.4.62.78.96 1.14L12 23.8l6.02-5.86c.34-.36.66-.74.96-1.14a10.18 10.18 0 0 0 1.82-8.48 9.9 9.9 0 0 0-2.96-6.09Z"
    />
    <path
      fill="#A6CE39"
      d="M12 4.4a6.4 6.4 0 0 0-6.4 6.4c0 2.3 1.2 4.32 3.02 5.48L12 19.2l3.38-2.92A6.38 6.38 0 0 0 18.4 10.8 6.4 6.4 0 0 0 12 4.4Z"
    />
    <circle cx="12" cy="10.8" r="2.4" fill="#fff" />
  </svg>
);
