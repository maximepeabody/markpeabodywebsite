"use client";

import Link from "next/link";
import { SculptureScene } from "@/components/SculptureScene";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="flex flex-1 bg-[#f4f2ec] text-neutral-900 overflow-x-hidden">
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col md:flex-row">
        <aside className="flex shrink-0 flex-row items-center justify-between px-4 py-4 text-xs uppercase tracking-[0.22em] text-neutral-700 sm:px-5 sm:py-6 md:flex-col md:items-start md:gap-6 md:px-6 md:py-10">
          <div className="font-medium">Mark Peabody</div>
          <nav className="flex flex-row flex-wrap gap-3 pt-1 text-[0.7rem] sm:gap-4 md:flex-col md:gap-2">
            <Link href="/work" className="text-left hover:text-black">
              Work
            </Link>
            <Link
              href="/archive"
              className="text-left text-neutral-500 hover:text-neutral-800"
            >
              Archive
            </Link>
            <Link
              href="/process"
              className="text-left text-neutral-500 hover:text-neutral-800"
            >
              Process
            </Link>
            <Link
              href="/notes"
              className="hidden text-left text-neutral-500 hover:text-neutral-800 md:inline"
            >
              Notes
            </Link>
            <Link
              href="/about"
              className="hidden text-left text-neutral-500 hover:text-neutral-800 md:inline"
            >
              About
            </Link>
          </nav>
        </aside>

        <section className="relative flex flex-1 flex-col min-w-0">
          <motion.div
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.16, 0.84, 0.44, 1] }}
            className="flex flex-1 items-center justify-center px-4 pb-6 pt-12 sm:px-6 sm:pb-10 md:px-10 md:pb-14 md:pt-20"
          >
            <div className="relative aspect-[4/5] w-full max-w-full overflow-hidden bg-[#f4f2ec] sm:max-w-3xl sm:aspect-[16/10]">
              <SculptureScene className="h-full w-full" />
            </div>
          </motion.div>

          <section className="flex flex-col gap-2 px-4 pb-5 text-[0.78rem] leading-relaxed text-neutral-700 sm:px-6 sm:pb-6 md:flex-row md:items-center md:justify-between md:px-10 md:pb-8">
            <p className="max-w-xl text-[0.78rem] leading-relaxed">
              Sculpture informed by structure and time. Former general
              contractor in Kingston, Ontario, now working with mass, light,
              and surface.
            </p>
            <p className="text-[0.7rem] uppercase tracking-[0.26em] text-neutral-500">
              Kingston · Ontario
            </p>
          </section>
        </section>
      </div>
    </main>
  );
}



