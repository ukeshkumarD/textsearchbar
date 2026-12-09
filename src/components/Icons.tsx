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

export const ArcReactorEmblem: React.FC<IconProps> = ({className = 'w-[18px] h-[18px]'}) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="9.25" stroke="currentColor" strokeWidth="1.6" />
    <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.6" />
    <circle cx="12" cy="12" r="1.7" fill="currentColor" />
    <path
      d="M12 2.75V7.2M12 16.8V21.25M2.75 12H7.2M16.8 12H21.25M5.4 5.4L8.6 8.6M15.4 15.4L18.6 18.6M18.6 5.4L15.4 8.6M8.6 15.4L5.4 18.6"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
    />
  </svg>
);

export const ShieldStarEmblem: React.FC<IconProps> = ({className = 'w-[18px] h-[18px]'}) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="9.25" stroke="currentColor" strokeWidth="1.6" />
    <circle cx="12" cy="12" r="5.6" stroke="currentColor" strokeWidth="1.35" opacity="0.72" />
    <path
      d="M12 7.4L13.25 10.55L16.6 10.75L14 12.95L14.85 16.25L12 14.4L9.15 16.25L10 12.95L7.4 10.75L10.75 10.55L12 7.4Z"
      fill="currentColor"
    />
  </svg>
);

export const MjolnirEmblem: React.FC<IconProps> = ({className = 'w-[18px] h-[18px]'}) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M5.2 4.8H16.8L18.6 6.7V11.1L16.8 13H5.2L3.4 11.1V6.7L5.2 4.8Z"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path
      d="M11 13V20.2M9.1 20.2H12.9"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <path
      d="M19.8 11.2L16.4 15.8H19.1L17.2 20.5L21.5 14.8H18.8L19.8 11.2Z"
      fill="currentColor"
    />
  </svg>
);

export const SanctumSealEmblem: React.FC<IconProps> = ({className = 'w-[18px] h-[18px]'}) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="9.25" stroke="currentColor" strokeWidth="1.55" />
    <path
      d="M12 2.8V21.2M4.4 7.5C7.6 10.2 16.4 10.2 19.6 7.5M4.4 16.5C7.6 13.8 16.4 13.8 19.6 16.5"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
    <circle cx="12" cy="12" r="2.2" fill="currentColor" />
  </svg>
);

export const PantherCrestEmblem: React.FC<IconProps> = ({className = 'w-[18px] h-[18px]'}) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M6 4.5L9.4 7.8H14.6L18 4.5L19.2 12.2L12 19.8L4.8 12.2L6 4.5Z"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path
      d="M8.4 11.4L10.8 12.4M15.6 11.4L13.2 12.4M10.2 15.2L12 16.6L13.8 15.2"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const InfinityCrestEmblem: React.FC<IconProps> = ({className = 'w-[18px] h-[18px]'}) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M12 3.2L19.5 12L12 20.8L4.5 12L12 3.2Z"
      stroke="currentColor"
      strokeWidth="1.55"
      strokeLinejoin="round"
    />
    <circle cx="12" cy="12" r="2.6" fill="currentColor" />
    <circle cx="12" cy="7.2" r="1.15" fill="currentColor" opacity="0.85" />
    <circle cx="16.4" cy="12" r="1.15" fill="currentColor" opacity="0.85" />
    <circle cx="7.6" cy="12" r="1.15" fill="currentColor" opacity="0.85" />
    <circle cx="12" cy="16.8" r="1.15" fill="currentColor" opacity="0.85" />
  </svg>
);


