import React from 'react';

interface IconProps extends React.SVGProps<SVGSVGElement> {
  className?: string;
}

const ShareIcon: React.FC<IconProps> = ({ className = 'w-6 h-6', ...props }) => (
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
      d="M7.217 10.907a2.25 2.25 0 100 2.186m0-2.186A2.25 2.25 0 0116.5 12a2.25 2.25 0 01-9.283 1.093m0-2.186l-1.068 1.069m6.115-1.069a2.25 2.25 0 100 2.186m0-2.186A2.25 2.25 0 017.217 12a2.25 2.25 0 019.283 1.093M18.75 9a2.25 2.25 0 100 4.5 2.25 2.25 0 000-4.5z"
    />
  </svg>
);

export default ShareIcon;
