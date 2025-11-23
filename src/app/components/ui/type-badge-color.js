import { getTypeColor } from "../../lib/pokemon";

export default function TypeBadge({ type, className = "" }) {
  if (!type) return null;

  return (
    <span
      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-white shadow-sm ${className}`}
      style={{ backgroundColor: getTypeColor(type) }}
    >
      {type}
    </span>
  );
}

