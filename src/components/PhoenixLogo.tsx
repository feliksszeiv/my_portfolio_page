export default function PhoenixLogo({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="phx" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c7a6ff" />
          <stop offset="1" stopColor="#5b3bd6" />
        </linearGradient>
      </defs>
      <g fill="url(#phx)">
        <path d="M32 6l3.5 9L32 21l-3.5-6z" />
        <path d="M30 22L4 12l8 14-9 4 12 3-5 9 14-6 6 14z" />
        <path d="M34 22l26-10-8 14 9 4-12 3 5 9-14-6-6 14z" />
        <path d="M32 24l5 10-5 20-5-20z" opacity="0.9" />
      </g>
    </svg>
  );
}
