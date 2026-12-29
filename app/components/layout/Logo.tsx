interface LogoProps {
  size?: number;
}

export default function Logo({ size = 28 }: LogoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="var(--color-ink)" />
      <path
        d="M20.5 9.8A8 8 0 1 0 20.5 22.2"
        fill="none"
        stroke="var(--color-ground)"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path d="M19 11.6v8.8l7.4-4.4z" fill="var(--color-ground)" />
    </svg>
  );
}
