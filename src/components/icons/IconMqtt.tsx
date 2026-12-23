import React from "react";

type IconProps = React.SVGProps<SVGSVGElement>;

export const IconMqtt = (props: IconProps) => (
  <svg {...props} viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
    <title>MQTT</title>
    <path
      fill="#660066"
      d="M4 6h10.5A13.5 13.5 0 0 1 28 19.5V26h-4.2v-6.5A9.3 9.3 0 0 0 14.5 10.2H4V6Zm0 8.2h8.2A7.8 7.8 0 0 1 20 22v4H4v-4.2h11.6A3.6 3.6 0 0 0 12.2 18.4H4v-4.2Zm0 8.2h6.4V26H4v-3.6Z"
    />
  </svg>
);
