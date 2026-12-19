export function MandalaSvg({ className = "" }: { className?: string }) {
  const petals = Array.from({ length: 12 }, (_, i) => i * 30);
  const outerPetals = Array.from({ length: 24 }, (_, i) => i * 15);

  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="200"
        cy="200"
        r="188"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="4 6"
        opacity="0.5"
      />
      <circle
        cx="200"
        cy="200"
        r="160"
        stroke="currentColor"
        strokeWidth="1.2"
        opacity="0.6"
      />
      <circle
        cx="200"
        cy="200"
        r="112"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.5"
      />
      <circle
        cx="200"
        cy="200"
        r="52"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.7"
      />

      {outerPetals.map((deg) => (
        <g key={`o-${deg}`} transform={`rotate(${deg} 200 200)`}>
          <path
            d="M200 22 C208 42, 208 58, 200 72 C192 58, 192 42, 200 22 Z"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.45"
          />
        </g>
      ))}

      {petals.map((deg) => (
        <g key={`i-${deg}`} transform={`rotate(${deg} 200 200)`}>
          <path
            d="M200 68 C218 98, 218 130, 200 152 C182 130, 182 98, 200 68 Z"
            stroke="currentColor"
            strokeWidth="1.3"
            opacity="0.7"
          />
          <circle cx="200" cy="48" r="3" fill="currentColor" opacity="0.6" />
        </g>
      ))}

      <circle cx="200" cy="200" r="14" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="200" cy="200" r="5" fill="currentColor" />
    </svg>
  );
}
