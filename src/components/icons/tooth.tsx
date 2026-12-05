import type { SVGProps } from "react";

/**
 * Tooth icon drawn in the same 24x24 / 2px-stroke style as lucide-react,
 * so it drops in anywhere a lucide icon is used.
 */
export function Tooth({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M12 5.5C10.5 4 9 3.5 7.5 3.5 5 3.5 3.5 5.5 3.5 8c0 1.5.5 2.8.9 4.2.4 1.4.6 2.8.8 4.2.2 1.5.4 2.8 1 3.6.5.7 1.4.8 2 .2.5-.5.8-1.5 1-2.6.2-1.2.3-2.3 1.3-2.3h1c1 0 1.1 1.1 1.3 2.3.2 1.1.5 2.1 1 2.6.6.6 1.5.5 2-.2.6-.8.8-2.1 1-3.6.2-1.4.4-2.8.8-4.2.4-1.4.9-2.7.9-4.2 0-2.5-1.5-4.5-4-4.5-1.5 0-3 .5-4.5 2z" />
    </svg>
  );
}
