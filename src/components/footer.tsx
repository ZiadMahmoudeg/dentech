"use client";

import Link from "next/link";
import { Logo } from "./logo";
import { useI18n } from "./language-provider";

export function Footer() {
  const { t } = useI18n();

  const columns = [
    {
      heading: t.footer.product,
      links: [
        { href: "/opportunities", label: t.footer.browseOpportunities },
        { href: "/#how-it-works", label: t.footer.howItWorks },
        { href: "/register", label: t.footer.getStarted },
      ],
    },
    {
      heading: t.footer.forProviders,
      links: [
        { href: "/register", label: t.footer.postSpot },
        { href: "/#for-providers", label: t.footer.whyPost },
        { href: "/login", label: t.footer.providerSignIn },
      ],
    },
    {
      heading: t.footer.account,
      links: [
        { href: "/login", label: t.footer.signIn },
        { href: "/register", label: t.footer.createAccount },
        { href: "/dashboard", label: t.footer.dashboard },
      ],
    },
  ];

  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              {t.brand.tagline}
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
          <p>{t.footer.copyright}</p>
          <p>{t.footer.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
