const common = {
  width: 28,
  height: 28,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export function CopilotIcon() {
  return (
    <svg {...common}>
      <path d="M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9L12 3z" />
      <path d="M19 15l.8 1.9 1.9.8-1.9.8L19 20.4l-.8-1.9-1.9-.8 1.9-.8L19 15z" />
    </svg>
  );
}

export function RehitIcon() {
  return (
    <svg {...common}>
      <path d="M3 12a9 9 0 1 0 2.6-6.4" />
      <path d="M3 4v4h4" />
      <path d="M12 8v4l3 2" />
    </svg>
  );
}

export function CheckpointIcon() {
  return (
    <svg {...common}>
      <rect x="4.5" y="3.5" width="15" height="18" rx="2.5" />
      <path d="M9 3.5V6h6V3.5" />
      <path d="M8.5 13.5l2.5 2.5 4.5-5" />
    </svg>
  );
}

export function VivaBotIcon() {
  return (
    <svg {...common}>
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5.5 11a6.5 6.5 0 0 0 13 0" />
      <path d="M12 17.5V21M9 21h6" />
    </svg>
  );
}

export const TOOL_ICONS = {
  "course-copilot": CopilotIcon,
  rehit: RehitIcon,
  checkpoint: CheckpointIcon,
  "viva-bot": VivaBotIcon,
};
