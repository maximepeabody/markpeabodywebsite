"use client";

import Link from "next/link";

export default function WorkPage() {
  return (
    <main className="flex min-h-screen flex-1 bg-[#f4f2ec] text-neutral-900">
      <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-between px-4 py-10 sm:px-6 md:px-10">
        <header className="flex items-center justify-between text-xs uppercase tracking-[0.22em] text-neutral-700">
          <Link href="/" className="hover:text-black">
            Mark Peabody
          </Link>
          <nav className="flex gap-4 text-[0.7rem]">
            <Link href="/work" className="text-neutral-900">
              Work
            </Link>
            <Link href="/archive" className="text-neutral-500">
              Archive
            </Link>
            <Link href="/process" className="text-neutral-500">
              Process
            </Link>
            <Link href="/notes" className="text-neutral-500">
              Notes
            </Link>
            <Link href="/about" className="text-neutral-500">
              About
            </Link>
          </nav>
        </header>

        <section className="flex flex-1 flex-col items-start justify-center gap-4">
          <p className="text-[0.75rem] uppercase tracking-[0.28em] text-neutral-500">
            Work
          </p>
          <h1 className="max-w-xl font-serif text-2xl tracking-tight sm:text-3xl">
            Selected sculpture and projects will appear here shortly.
          </h1>
          <p className="max-w-md text-sm leading-relaxed text-neutral-700">
            Mark is currently documenting recent pieces and preparing a focused
            selection of works for this site.
          </p>
        </section>

        <footer className="mt-8 text-[0.7rem] uppercase tracking-[0.24em] text-neutral-500">
          Kingston · Ontario
        </footer>
      </div>
    </main>
  );
}

