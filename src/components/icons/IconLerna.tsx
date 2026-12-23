import React from "react";

type IconProps = React.SVGProps<SVGSVGElement>;

export const IconLerna = (props: IconProps) => (
  <svg {...props} viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
    <title>Lerna</title>
    <path
      fill="#9333EA"
      d="M16 3 4 9.5v13L16 29l12-6.5v-13L16 3Zm0 3.2 8.6 4.6L16 15.4 7.4 10.8 16 6.2Zm-9.2 6.6 8.2 4.4v8.6l-8.2-4.4v-8.6Zm10.4 13v-8.6l8.2-4.4v8.6l-8.2 4.4Z"
    />
  </svg>
);
