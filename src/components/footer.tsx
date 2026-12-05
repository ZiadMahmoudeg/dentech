import Link from "next/link";
import { Logo } from "./logo";

const columns = [
  {
    heading: "Product",
    links: [
      { href: "/opportunities", label: "Browse opportunities" },
      { href: "/#how-it-works", label: "How it works" },
      { href: "/register", label: "Get started" },
    ],
  },
  {
    heading: "For providers",
    links: [
      { href: "/register", label: "Post a training spot" },
      { href: "/#for-providers", label: "Why post with us" },
      { href: "/login", label: "Provider sign in" },
    ],
  },
  {
    heading: "Account",
    links: [
      { href: "/login", label: "Sign in" },
      { href: "/register", label: "Create account" },
      { href: "/dashboard", label: "Dashboard" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              Supervised dental training for students and graduates — with every
              hour logged, verified, and certificate-ready.
            </p>
          </div>

          {columns.map((column) => (
            <div key={column.heading}>
              <h3 className="text-sm font-semibold text-sea">
                {column.heading}
              </h3>
              <ul className="mt-4 space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="btn btn-ghost px-0 py-0 text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 DentTrain. All rights reserved.</p>
          <p>All training is supervised by licensed professionals.</p>
        </div>
      </div>
    </footer>
  );
}
