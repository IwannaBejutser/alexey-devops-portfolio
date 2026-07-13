import type { ReactNode } from 'react';

function Icon({
  size = 18,
  children,
  className = '',
}: {
  size?: number;
  children: ReactNode;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

export const SunIcon = ({ size = 18 }: { size?: number }) => (
  <Icon size={size}>
    <circle cx="10" cy="10" r="3.2" />
    <path d="M10 1.5v2M10 16.5v2M1.5 10h2M16.5 10h2M4 4l1.4 1.4M14.6 14.6 16 16M16 4l-1.4 1.4M5.4 14.6 4 16" />
  </Icon>
);
export const MoonIcon = ({ size = 18 }: { size?: number }) => (
  <Icon size={size}>
    <path d="M16.8 12.8A7.2 7.2 0 0 1 7.2 3.2 7 7 0 1 0 16.8 12.8Z" />
    <path d="M13.8 3.2v2M12.8 4.2h2" />
  </Icon>
);
export const MenuIcon = ({ size = 18 }: { size?: number }) => (
  <Icon size={size}>
    <path d="M3 5.5h14M3 10h10M3 14.5h14" />
    <circle cx="15.8" cy="10" r="1" fill="currentColor" stroke="none" />
  </Icon>
);
export const CloseIcon = ({ size = 18 }: { size?: number }) => (
  <Icon size={size}>
    <path d="m4.2 4.2 11.6 11.6M15.8 4.2 4.2 15.8" />
    <circle cx="10" cy="10" r="8" opacity=".25" />
  </Icon>
);
export const ArrowDownIcon = ({ size = 18 }: { size?: number }) => (
  <Icon size={size}>
    <path d="M10 2.5v13M5.5 11.5 10 16l4.5-4.5" />
  </Icon>
);
export const CodeIcon = ({ size = 18 }: { size?: number }) => (
  <Icon size={size}>
    <rect x="2.5" y="3" width="15" height="14" rx="2" />
    <path d="m7.5 7-2.5 3 2.5 3M12.5 7l2.5 3-2.5 3M11 5.8 9 14.2" />
  </Icon>
);
export const MailIcon = ({ size = 18 }: { size?: number }) => (
  <Icon size={size}>
    <rect x="2.3" y="4" width="15.4" height="12" rx="2" />
    <path d="m3.2 5.2 6.8 5.3 6.8-5.3" />
    <path d="m3.2 14.8 4.4-4M16.8 14.8l-4.4-4" opacity=".45" />
  </Icon>
);
export const SendIcon = ({ size = 18 }: { size?: number }) => (
  <Icon size={size}>
    <path d="m2.5 9.3 14.8-6.1-5.6 14.1-2.3-5.6-6.9-2.4Z" />
    <path d="m9.4 11.7 7.9-8.5" />
  </Icon>
);
export const NetworkIcon = ({ size = 18 }: { size?: number }) => (
  <Icon size={size}>
    <rect x="2.5" y="3" width="5" height="5" rx="1" />
    <rect x="12.5" y="12" width="5" height="5" rx="1" />
    <circle cx="15" cy="5.5" r="2.5" />
    <circle cx="5" cy="14.5" r="2.5" />
    <path d="M7.5 5.5h5M15 8v4M12.5 14.5h-5M5 12V8" />
  </Icon>
);
