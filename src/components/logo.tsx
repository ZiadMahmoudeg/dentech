import Link from "next/link";

function ToothMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2.4c-1.8 0-2.7.9-4.4.9-1.4 0-2.6.6-3.3 1.8C3.5 6.4 3.2 8.2 3.6 10.2c.4 2.1 1.2 3.5 1.7 5.3.4 1.5.6 3.2 1.2 4.4.5 1.1 1.5 1.6 2.4 1.2.9-.4 1.3-1.5 1.5-2.8.2-1.2.4-2.4 1.6-2.4h.1c1.2 0 1.4 1.2 1.6 2.4.2 1.3.6 2.4 1.5 2.8.9.4 1.9-.1 2.4-1.2.6-1.2.8-2.9 1.2-4.4.5-1.8 1.3-3.2 1.7-5.3.4-2 .1-3.8-.7-5.1-.7-1.2-1.9-1.8-3.3-1.8-1.7 0-2.6-.9-4.4-.9z" />
    </svg>
  );
}

export function Logo({
  className = "",
  href = "/",
}: {
  className?: string;
  href?: string;
}) {
  return (
    <Link
      href={href}
      className={`flex items-center gap-2.5 ${className}`}
      aria-label="DentTrain home"
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-on-primary">
        <ToothMark className="h-5 w-5" />
      </span>
      <span className="text-lg font-semibold tracking-tight text-sea">
        Dent<span className="text-primary">Train</span>
      </span>
    </Link>
  );
}
