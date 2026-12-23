import React from "react";

type IconProps = React.SVGProps<SVGSVGElement>;

export const IconRest = (props: IconProps) => (
  <svg {...props} viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
    <title>REST API</title>
    <rect x="3" y="6" width="26" height="20" rx="3" fill="#2F6FED" />
    <path
      d="M9 12h6.2c1.8 0 3 1.1 3 2.7 0 1.2-.6 2.1-1.7 2.5L18.8 20h-2.4l-2-2.6H11.4V20H9V12Zm2.4 1.8v2.2h2.4c.8 0 1.3-.4 1.3-1.1s-.5-1.1-1.3-1.1h-2.4ZM20.2 12H23l2.8 8h-2.3l-.5-1.6h-2.9L19.6 20h-2.2l2.8-8Zm1.4 2.2-1 3.2h2l-1-3.2Z"
      fill="#fff"
    />
  </svg>
);
