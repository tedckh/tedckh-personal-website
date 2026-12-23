import React from "react";

type IconProps = React.SVGProps<SVGSVGElement>;

export const IconFlutter = (props: IconProps) => (
  <svg {...props} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <title>Flutter</title>
    <path
      fill="#02569B"
      d="M14.314 0 2.3 12l3.7 3.7L21.684.013h-7.357zm.014 11.072L7.857 17.53l6.47 6.47H21.7l-6.46-6.468 6.46-6.46h-7.37z"
    />
    <path fill="#0175C2" d="m14.328 17.53 3.606 3.606-3.47 2.864-3.607-3.606z" />
    <path fill="#13B9FD" d="m11.114 14.316 3.214 3.214 3.606-3.214-3.214-3.214z" />
  </svg>
);
