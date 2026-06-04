export function OrangeScribble({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4 20 C 30 8, 50 32, 80 18 S 130 6, 160 22 S 185 34, 196 20"
        stroke="#F4B942"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

export function PurpleHalfCircle({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M 60 0 A 60 60 0 0 1 120 60 A 60 60 0 0 1 60 120"
        stroke="#7C3AED"
        strokeWidth="12"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

export function CoralTriangle({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <polygon
        points="50,5 95,90 5,90"
        fill="#FF6F6F"
        opacity="0.85"
      />
    </svg>
  );
}

export function CoralPolygon({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <polygon
        points="60,5 115,35 115,85 60,115 5,85 5,35"
        fill="#FF6F6F"
        opacity="0.85"
      />
    </svg>
  );
}

export function CurvedDecorativeLine({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 60 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M 30 0 C 60 80, 0 160, 30 240 S 60 320, 30 400"
        stroke="#111111"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

export function FlowingRedPath({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 600"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <path
        d="M 0 100 C 200 50, 400 300, 600 200 S 900 400, 1200 150"
        stroke="#FF6F6F"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="8 6"
        fill="none"
        opacity="0.5"
      />
    </svg>
  );
}

export function CoralArrows({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M 10 60 C 40 20, 80 60, 100 30" stroke="#FF6F6F" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M 90 30 L 100 30 L 98 40" stroke="#FF6F6F" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M 110 60 C 140 20, 180 60, 195 35" stroke="#FF6F6F" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M 185 35 L 195 35 L 193 45" stroke="#FF6F6F" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}

export function PurpleAbstractShape({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <ellipse cx="80" cy="100" rx="70" ry="90" stroke="#7C3AED" strokeWidth="10" fill="none" opacity="0.6" />
      <ellipse cx="80" cy="100" rx="40" ry="55" fill="#7C3AED" opacity="0.12" />
    </svg>
  );
}
