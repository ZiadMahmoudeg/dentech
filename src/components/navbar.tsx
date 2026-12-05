"use client";

import Link from "next/link";
import { useState } from "react";
import { LayoutDashboard, LogOut, Menu, X } from "lucide-react";
import { signOutAction } from "@/lib/auth-actions";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";

const links = [
  { href: "/opportunities", label: "Opportunities" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#for-providers", label: "For providers" },
];

export type NavbarUser = {
  name: string;
  role: "trainee" | "provider";
} | null;

export function Navbar({ user = null }: { user?: NavbarUser }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ice/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Logo />

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="btn btn-ghost px-0 py-1">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
          {user ? (
            <>
              <Link
                href="/dashboard"
                className="btn btn-ghost px-3 py-2 text-sea"
              >
                <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
                {user.name.split(" ")[0]}
              </Link>
              <form action={signOutAction}>
                <button type="submit" className="btn btn-outline px-4 py-2.5">
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                  Sign out
                </button>
              </form>
            </>
          ) : (
            <>
              <Link href="/login" className="btn btn-ghost px-3 py-2 text-sea">
                Sign in
              </Link>
              <Link href="/register" className="btn btn-primary px-4 py-2.5">
                Get started
              </Link>
            </>
          )}
        </div>

        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            className="btn btn-ghost h-10 w-10 rounded-lg p-0 text-sea"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="border-t border-line bg-ice px-6 pb-6 pt-4 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="btn btn-ghost block w-full rounded-lg px-3 py-3 text-base text-sea"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-col gap-2">
            {user ? (
              <>
                <Link
                  href="/dashboard"
                  className="btn btn-outline w-full px-4 py-3"
                  onClick={() => setOpen(false)}
                >
                  Dashboard · {user.name.split(" ")[0]}
                </Link>
                <form action={signOutAction}>
                  <button type="submit" className="btn btn-primary w-full px-4 py-3">
                    Sign out
                  </button>
                </form>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="btn btn-outline w-full px-4 py-3"
                  onClick={() => setOpen(false)}
                >
                  Sign in
                </Link>
                <Link
                  href="/register"
                  className="btn btn-primary w-full px-4 py-3"
                  onClick={() => setOpen(false)}
                >
                  Get started
                </Link>
              </>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}