"use client";

import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="flex min-h-screen flex-1 bg-[#f4f2ec] text-neutral-900">
      <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-between px-4 py-10 sm:px-6 md:px-10">
        <header className="flex items-center justify-between text-xs uppercase tracking-[0.22em] text-neutral-700">
          <Link href="/" className="hover:text-black">
            Mark Peabody
          </Link>
          <nav className="flex gap-4 text-[0.7rem]">
            <Link href="/work" className="text-neutral-500">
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
            <Link href="/about" className="text-neutral-900">
              About
            </Link>
          </nav>
        </header>

        <section className="flex flex-1 flex-col justify-center gap-5">
          <p className="text-[0.75rem] uppercase tracking-[0.28em] text-neutral-500">
            About
          </p>
          <div className="max-w-xl space-y-3 text-sm leading-relaxed text-neutral-800">
            <p>
              Mark Peabody is a Kingston-based artist with deep roots in Canadian
              studio craft and design. A graduate of OCAD University, he gained
              recognition in the late 1980s and early 1990s for his innovative
              functional metalwork, including a prize-winning coffee/tea service
              exhibited at the Ontario Crafts Council and a solo show,{" "}
              <span className="italic">Self Contained</span>, at The Craft Gallery
              in Toronto.
            </p>
            <p>
              For over thirty years, Mark channeled his design expertise into Mark
              Peabody Custom Builder, creating custom homes and earning acclaim for
              sensitive heritage restorations across the Kingston region, including
              multiple awards from the Frontenac Heritage Foundation.
            </p>
            <p>
              Now fully focused on his studio practice, Mark is producing new work
              that reflects a lifetime of craftsmanship, material exploration, and
              refined design sensibility. He lives and works in Kingston, Ontario,
              where he continues to support the local arts community.
            </p>
          </div>
        </section>

        <footer className="mt-8 text-[0.7rem] uppercase tracking-[0.24em] text-neutral-500">
          Kingston · Ontario
        </footer>
      </div>
    </main>
  );
}

