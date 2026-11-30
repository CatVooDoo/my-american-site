import Link from "next/link";
import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";

export interface LegalSection {
  title: string;
  content: ReactNode;
}

interface LegalPageProps {
  title: string;
  subtitle: string;
  effectiveDate: string;
  sections: LegalSection[];
}

export function LegalPage({
  title,
  subtitle,
  effectiveDate,
  sections,
}: LegalPageProps) {
  return (
    <div className="relative flex min-h-screen flex-col bg-white font-sans text-zinc-950 dark:bg-black dark:text-zinc-50">
      <Header />

      <main className="relative z-10 mx-auto w-full max-w-3xl flex-1 px-6 py-16 sm:py-24">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-zinc-500 transition-colors hover:text-black dark:text-zinc-400 dark:hover:text-white"
        >
          <span aria-hidden="true">←</span>
          Back to home
        </Link>

        <header className="mt-8 border-b border-black/[.08] pb-8 dark:border-white/[.12]">
          <p className="text-xs font-medium uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
            Effective Date: {effectiveDate}
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-black dark:text-white sm:text-5xl">
            {title}
          </h1>
          <dl className="mt-4 space-y-1 text-sm text-zinc-600 dark:text-zinc-400">
            <div>
              <dt className="inline font-semibold">Website: </dt>
              <dd className="inline"><a href="https://richcorp.online" className="underline underline-offset-4">https://richcorp.online</a></dd>
            </div>
            <div>
              <dt className="inline font-semibold">Contact Email: </dt>
              <dd className="inline"><a href="mailto:nikitaminaev58@icloud.com" className="underline underline-offset-4">nikitaminaev58@icloud.com</a></dd>
            </div>
          </dl>
          <p className="mt-4 text-base leading-7 text-zinc-600 dark:text-zinc-400">
            {subtitle}
          </p>
        </header>

        <div className="mt-10 space-y-10">
          {sections.map((section) => (
            <section key={section.title} className="space-y-3">
              <h2 className="text-lg font-semibold tracking-tight text-black dark:text-white">
                {section.title}
              </h2>
              <div className="space-y-3 text-base leading-7 text-zinc-600 dark:text-zinc-400 [&_h3]:pt-3 [&_h3]:font-semibold [&_h3]:text-zinc-950 dark:[&_h3]:text-zinc-50 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5 [&_a]:underline [&_a]:underline-offset-4 [&_code]:break-all [&_code]:text-sm">
                {section.content}
              </div>
            </section>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
