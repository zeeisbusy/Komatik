import React from 'react';

interface IconProps extends React.SVGProps<SVGSVGElement> {
  className?: string;
}

const ChatBubbleIcon: React.FC<IconProps> = ({ className = 'w-6 h-6', ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth="1.5"
    stroke="currentColor"
    className={className}
    {...props}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H16.5m2.25-4.5H18a2.25 2.25 0 00-2.25-2.25H6.75A2.25 2.25 0 004.5 6.75v.75m.75 10.5h11.25c.621 0 1.125-.504 1.125-1.125v-9.45c0-1.012.373-1.943 1.01-2.654L18 6.75m.75 10.5V19.5a2.25 2.25 0 01-2.25 2.25H6.75A2.25 2.25 0 014.5 19.5v-2.25m.75-10.5h6.75m-6.75 0h-1.5a2.25 2.25 0 00-2.25 2.25v.75m7.5-4.5h2.25m-4.5 0h-1.5"
    />
  </svg>
);

export default ChatBubbleIcon;
