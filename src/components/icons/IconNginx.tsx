import React from "react";

type IconProps = React.SVGProps<SVGSVGElement>;

export const IconNginx = (props: IconProps) => (
  <svg {...props} viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
    <title>Nginx</title>
    <path
      fill="#009639"
      d="M16 2 3.5 9.2v13.6L16 30l12.5-7.2V9.2L16 2Zm6.6 21.6h-3.2l-6.2-8.7v8.7H9.8V8.4h3.3l6.1 8.6V8.4h3.4v15.2Z"
    />
  </svg>
);
