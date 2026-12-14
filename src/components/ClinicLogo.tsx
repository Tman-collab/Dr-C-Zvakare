export function ClinicLogo({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="36" height="36" rx="8" fill="#0f3b5f" />
      <path
        d="M18 6.5C18 6.5 26 9.5 26 17.2C26 23.2 21.8 27.6 18 29.5C14.2 27.6 10 23.2 10 17.2C10 9.5 18 6.5 18 6.5Z"
        stroke="#cce5ff"
        strokeWidth="1.5"
        fill="#002541"
      />
      <path
        d="M18 12.5V22.5M13 17.5H23"
        stroke="#25D366"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
