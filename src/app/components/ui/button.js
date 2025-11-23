'use client';

export default function Button({
  variant = "primary",
  className = "",
  children,
  ...props
}) {
  const baseClasses =
    "inline-flex items-center justify-center rounded-full border text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50";

  const variants = {
    primary:
      "border-transparent bg-[var(--color-marinter)] px-5 py-2 text-white shadow hover:shadow-lg focus-visible:outline-[var(--color-marinter)]",
    ghost:
      "border-transparent bg-transparent px-3 py-2 text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white focus-visible:outline-[var(--color-marinter)]",
    outline:
      "border-zinc-200 bg-white px-4 py-2 text-zinc-900 hover:border-[var(--color-marinter)] hover:text-[var(--color-marinter)] dark:border-zinc-700 dark:bg-transparent dark:text-white",
  };

  const variantClasses = variants[variant] ?? variants.primary;

  return (
    <button
      className={`${baseClasses} ${variantClasses} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

