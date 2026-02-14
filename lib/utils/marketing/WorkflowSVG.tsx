// components/marketing/WorkflowSVG.tsx
export function WorkflowSVG({ title }: { title?: string }) {
  return (
    <svg viewBox="0 0 640 220" className="w-full h-full text-white/80">
      <g fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="20" y="80" rx="14" ry="14" width="160" height="60" />
        <text x="100" y="115" textAnchor="middle" fontSize="14" fill="currentColor">
          Trigger
        </text>

        <path d="M180 110 L260 110" />

        <rect x="260" y="80" rx="14" ry="14" width="160" height="60" />
        <text x="340" y="115" textAnchor="middle" fontSize="14" fill="currentColor">
          AI Agent
        </text>

        <path d="M420 110 L500 110" />

        <rect x="500" y="80" rx="14" ry="14" width="120" height="60" />
        <text x="560" y="115" textAnchor="middle" fontSize="14" fill="currentColor">
          Action
        </text>
      </g>
    </svg>
  );
}
