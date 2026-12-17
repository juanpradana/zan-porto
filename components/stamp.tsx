export interface StampProps {
  variant: "public" | "redacted";
  label?: string;
}

/** Stempel status dossier: PUBLIC atau REDACTED (PRD §5.3, §9.2). */
export function Stamp({ variant, label }: StampProps) {
  const text = label ?? (variant === "public" ? "PUBLIC" : "REDACTED");
  return (
    <span className={`stamp stamp--${variant}`} aria-label={`status: ${text}`}>
      {text}
    </span>
  );
}
