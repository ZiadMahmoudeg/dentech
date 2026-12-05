import type { Metadata } from "next";
import { Suspense } from "react";
import localFont from "next/font/local";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { getSessionUser } from "@/lib/auth";

const figtree = localFont({
  src: [
    {
      path: "../fonts/figtree-latin.woff2",
      weight: "300 900",
      style: "normal",
    },
  ],
  variable: "--font-figtree",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "DentTrain — Supervised dental training, documented",
    template: "%s · DentTrain",
  },
  description:
    "DentTrain connects dentistry and prosthetics students with clinics and labs offering supervised training — every hour logged, verified, and certificate-ready.",
};

async function NavbarWithSession() {
  const user = await getSessionUser();

  return <Navbar user={user ? { name: user.name, role: user.role } : null} />;
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${figtree.variable} h-full antialiased`}
      data-scroll-behavior="smooth"
      data-theme="light"
      suppressHydrationWarning
    >
      <head>
        {/* Applies the saved theme (or the OS preference) before the first
            paint so dark mode never flashes white. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("theme");if(!t)t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`,
          }}
        />
      </head>
      <body className="flex min-h-full flex-col">
        <Suspense fallback={<Navbar />}>
          <NavbarWithSession />
        </Suspense>
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
