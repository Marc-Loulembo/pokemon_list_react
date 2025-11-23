'use client';

const MAX_STAT_VALUE = 200;

function getPercentage(value) {
  return `${Math.min(100, Math.round((value / MAX_STAT_VALUE) * 100))}%`;
}

export default function PokemonStats({
  stats = [],
  limit,
  dense = false,
  title,
}) {
  const items = limit ? stats.slice(0, limit) : stats;

  if (!items.length) {
    return null;
  }

  return (
    <div className="flex w-full flex-col gap-3">
      {title ? (
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-400">
          {title}
        </p>
      ) : null}

      <ul className="flex flex-col gap-2">
        {items.map((stat) => (
          <li key={stat.id} className="flex flex-col gap-1">
            <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-zinc-400">
              <span>{stat.label}</span>
              <span className="font-semibold text-zinc-600 dark:text-zinc-200">
                {stat.value}
              </span>
            </div>
            <div
              className={`h-2 overflow-hidden rounded-full ${
                dense ? "bg-zinc-100 dark:bg-zinc-800" : "bg-zinc-200 dark:bg-zinc-800"
              }`}
            >
              <span
                className="block h-full rounded-full bg-[var(--color-marinter)]"
                style={{ width: getPercentage(stat.value) }}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

