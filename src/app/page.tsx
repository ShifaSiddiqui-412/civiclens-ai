
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  ArrowRight,
  MapPin,
  Camera,
  Recycle,
  Lightbulb,
  Construction,
  Droplets,
  Menu,
} from "lucide-react";

const problems = [
  { icon: Recycle, title: "Waste & sanitation", detail: "Overflowing bins and uncollected waste" },
  { icon: Construction, title: "Road conditions", detail: "Damaged roads and unsafe pathways" },
  { icon: Lightbulb, title: "Street lighting", detail: "Broken lights and dark streets" },
  { icon: Droplets, title: "Water issues", detail: "Leaks and water wastage" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F6F4EC] text-[#292D29]">

      {/* Navigation */}
      <nav className="border-b border-[#193D32]/15">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-2xl font-bold tracking-tight text-[#193D32]">
            civic<span className="font-normal">lens.</span>
          </Link>

          <div className="hidden items-center gap-9 text-sm md:flex">
            <Link href="#about" className="hover:text-[#C66B45]">Our purpose</Link>
            <Link href="#issues" className="hover:text-[#C66B45]">Civic issues</Link>
            <Link href="#process" className="hover:text-[#C66B45]">How it works</Link>
            <Link href="/dashboard" className="hover:text-[#C66B45]">Dashboard</Link>
          </div>

          <Link
            href="/report"
            className="flex items-center gap-2 bg-[#193D32] px-5 py-3 text-sm text-white transition hover:bg-[#C66B45]"
          >
            Report an issue <ArrowUpRight size={16} />
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 md:grid-cols-2 md:py-28">

        <div>
          <p className="mb-7 text-xs font-semibold uppercase tracking-[0.22em] text-[#C66B45]">
            A better way to see our cities
          </p>

          <h1 className="max-w-xl font-serif text-6xl leading-[1.08] tracking-tight text-[#193D32] md:text-7xl">
            Every street has a story.
            <span className="italic text-[#C66B45]"> Let's listen.</span>
          </h1>

          <p className="mt-7 max-w-lg text-base leading-8 text-[#64685F]">
            From broken streetlights to overflowing garbage,
            everyday problems deserve to be heard.
            CivicLens turns citizen reports into a clearer
            picture of what our communities need.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-5">
            <Link
              href="/report"
              className="flex items-center gap-3 bg-[#193D32] px-7 py-4 text-sm font-medium text-white transition hover:bg-[#C66B45]"
            >
              Make a report <ArrowRight size={17} />
            </Link>

            <Link href="#about" className="border-b border-[#193D32] pb-1 text-sm text-[#193D32]">
              Discover our purpose
            </Link>
          </div>

          <div className="mt-14 border-t border-[#193D32]/15 pt-5">
            <p className="text-xs uppercase tracking-widest text-[#85877F]">
              Built around one simple idea
            </p>
            <p className="mt-2 font-serif text-xl italic text-[#193D32]">
              Better information. Better communities.
            </p>
          </div>
        </div>

        {/* Editorial visual */}

        {/* Editorial visual */}
        <div className="relative">

          {/* 1. Main photograph */}
          <div className="relative h-[480px] overflow-hidden bg-[#D9DFD2]">

            <Image
              src="/Image/Kar4.jpg"
              alt="Urban street in Karachi"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-center"
            />

            {/* 2. Dark gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#193D32]/75 via-transparent to-black/10" />

            {/* 3. Top floating information card */}
            <div className="absolute right-6 top-6 max-w-[210px] bg-[#F6F4EC] p-5 shadow-xl">

              <Camera className="text-[#C66B45]" size={25} />

              <p className="mt-3 text-sm font-semibold text-[#193D32]">
                See a problem?
              </p>

              <p className="mt-1 text-xs leading-5 text-[#77796F]">
                Document what you notice in your neighbourhood.
              </p>

              <Link
                href="/report"
                className="mt-4 flex items-center gap-2 text-xs font-semibold text-[#C66B45]"
              >
                Report an issue <ArrowUpRight size={15} />
              </Link>

            </div>

            {/* 4. Bottom text overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-8 text-white">

              <p className="text-xs uppercase tracking-[0.2em] text-[#D9DFD2]">
                Community first
              </p>

              <h3 className="mt-2 font-serif text-2xl md:text-3xl">
                Your neighbourhood matters.
              </h3>

              <div className="mt-4 flex items-center gap-2 text-sm text-white/80">
                <MapPin size={16} />
                Karachi, Pakistan
              </div>

            </div>

          </div>

          {/* 5. Image caption */}
          <p className="mt-3 text-right text-xs tracking-wide text-[#85877F]">
            A community-led approach to smarter cities.
          </p>

        </div>

      </section>

      {/* Purpose */}
      <section id="about" className="bg-[#193D32] px-6 py-24 text-[#F6F4EC]">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#D9B49B]">
              Why CivicLens?
            </p>
            <h2 className="mt-6 max-w-lg font-serif text-4xl leading-tight md:text-5xl">
              Small problems can reveal a bigger picture.
            </h2>
          </div>

          <div className="flex items-center">
            <p className="text-base leading-8 text-[#D9DFD2]">
              One damaged road might be an isolated complaint.
              Several reports from the same area could reveal
              a recurring community issue. CivicLens uses AI
              to organize these reports, connect similar concerns
              and make civic information easier to understand.
            </p>
          </div>
        </div>
      </section>

      {/* Issues */}
      <section id="issues" className="mx-auto max-w-7xl px-6 py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C66B45]">
              What can be reported?
            </p>
            <h2 className="mt-4 font-serif text-4xl text-[#193D32] md:text-5xl">
              Issues that affect everyday life.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-7 text-[#77796F]">
            From public spaces to essential services,
            make community concerns visible.
          </p>
        </div>

        <div className="mt-14 grid border-t border-[#193D32]/20 sm:grid-cols-2">
          {problems.map((problem, index) => {
            const Icon = problem.icon;
            return (
              <div
                key={problem.title}
                className="flex gap-5 border-b border-[#193D32]/20 py-8 sm:pr-8"
              >
                <span className="text-sm text-[#C66B45]">0{index + 1}</span>
                <div className="flex-1">
                  <Icon size={26} strokeWidth={1.5} className="text-[#193D32]" />
                  <h3 className="mt-5 font-serif text-2xl text-[#193D32]">
                    {problem.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#77796F]">
                    {problem.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Process */}
      <section id="process" className="bg-[#E9E9DF] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs uppercase tracking-[0.2em] text-[#C66B45]">
            From observation to insight
          </p>
          <h2 className="mt-4 font-serif text-4xl text-[#193D32]">
            Three steps. One clearer picture.
          </h2>

          <div className="mt-14 grid gap-12 md:grid-cols-3">
            <div>
              <span className="font-serif text-5xl text-[#C66B45]">01</span>
              <h3 className="mt-6 text-lg font-semibold text-[#193D32]">Report</h3>
              <p className="mt-3 text-sm leading-7 text-[#77796F]">
                Describe the issue, attach a photograph and provide its location.
              </p>
            </div>
            <div>
              <span className="font-serif text-5xl text-[#C66B45]">02</span>
              <h3 className="mt-6 text-lg font-semibold text-[#193D32]">Understand</h3>
              <p className="mt-3 text-sm leading-7 text-[#77796F]">
                AI categorizes reports, summarizes concerns and identifies potential duplicates.
              </p>
            </div>
            <div>
              <span className="font-serif text-5xl text-[#C66B45]">03</span>
              <h3 className="mt-6 text-lg font-semibold text-[#193D32]">Discover</h3>
              <p className="mt-3 text-sm leading-7 text-[#77796F]">
                Explore patterns and recurring issues through organized civic information.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="bg-[#C66B45] px-6 py-20 text-center text-white">
        <p className="text-xs uppercase tracking-[0.2em]">Your city. Your voice.</p>
        <h2 className="mx-auto mt-5 max-w-2xl font-serif text-4xl leading-tight md:text-5xl">
          A better understanding starts with one report.
        </h2>
        <Link
          href="/report"
          className="mt-9 inline-flex items-center gap-3 bg-[#193D32] px-7 py-4 text-sm hover:bg-[#292D29]"
        >
          Report a civic issue <ArrowUpRight size={18} />
        </Link>
      </section>

      {/* Footer */}
      <footer className="bg-[#F6F4EC] px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <p className="font-serif text-2xl text-[#193D32]">civiclens.</p>
          <p className="text-xs text-[#77796F]">
            Turning citizen reports into smarter cities.
          </p>
          <p className="text-xs text-[#77796F]">© 2026 CivicLens AI</p>
        </div>
      </footer>
    </main>
  );
}
