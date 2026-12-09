import React from 'react';

interface IconProps {
  className?: string;
}

/** Crisp microphone icon matching the Top-Right card */
export const TopMicIcon: React.FC<IconProps> = ({className = 'w-[18px] h-[18px]'}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect
      x="9"
      y="3.5"
      width="6"
      height="10.5"
      rx="3"
      stroke="currentColor"
      strokeWidth="1.9"
    />
    <path
      d="M5.75 11.5C5.75 14.95 8.55 17.75 12 17.75C15.45 17.75 18.25 14.95 18.25 11.5"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
    />
    <path
      d="M12 17.75V20.75M9.5 20.75H14.5"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
    />
  </svg>
);

/** Refined outline microphone icon matching the Bottom-Left listening card */
export const ListeningMicIcon: React.FC<IconProps> = ({className = 'w-[24px] h-[24px]'}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect
      x="9.25"
      y="3.25"
      width="5.5"
      height="10.5"
      rx="2.75"
      stroke="currentColor"
      strokeWidth="1.65"
    />
    <path
      d="M6 11.25C6 14.5637 8.68629 17.25 12 17.25C15.3137 17.25 18 14.5637 18 11.25"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
    />
    <path
      d="M12 17.25V20.5"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
    />
  </svg>
);

export const CloseIcon: React.FC<IconProps> = ({className = 'w-[17px] h-[17px]'}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M6.5 6.5L17.5 17.5M17.5 6.5L6.5 17.5"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
    />
  </svg>
);

export const PlusIcon: React.FC<IconProps> = ({className = 'w-[22px] h-[22px]'}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M12 5.25V18.75M5.25 12H18.75"
      stroke="currentColor"
      strokeWidth="2.05"
      strokeLinecap="round"
    />
  </svg>
);

export const ChevronDownIcon: React.FC<IconProps> = ({className = 'w-[13px] h-[13px]'}) => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M4 6.25L8 10.25L12 6.25"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** Classic macOS-style black pointer arrow with crisp white outline */
export const PointerArrowIcon: React.FC<IconProps> = ({className = 'w-[28px] h-[34px]'}) => (
  <svg
    viewBox="0 0 28 34"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M3.2 2.4L3.2 26.8L9.6 20.8L14.2 30.2L18.4 28.1L13.8 18.8L22.8 18.4L3.2 2.4Z"
      fill="#080808"
      stroke="#FFFFFF"
      strokeWidth="2.1"
      strokeLinejoin="round"
    />
  </svg>
);

/** Crisp 5-bar voice waveform icon matching the initial 'Ask me anything...' button */
export const WaveformIcon: React.FC<IconProps> = ({className = 'w-[24px] h-[24px]'}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect x="4" y="10.25" width="2.1" height="3.5" rx="1.05" fill="currentColor" />
    <rect x="7.45" y="7.5" width="2.1" height="9" rx="1.05" fill="currentColor" />
    <rect x="10.95" y="4.5" width="2.1" height="15" rx="1.05" fill="currentColor" />
    <rect x="14.45" y="7.5" width="2.1" height="9" rx="1.05" fill="currentColor" />
    <rect x="17.9" y="10.25" width="2.1" height="3.5" rx="1.05" fill="currentColor" />
  </svg>
);

