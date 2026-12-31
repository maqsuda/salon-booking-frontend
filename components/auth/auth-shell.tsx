import type { ReactNode } from "react"
import Image from "next/image"
import Link from "next/link"
import { CalendarCheck, Scissors, ShieldCheck } from "lucide-react"

const perks = [
  {
    icon: CalendarCheck,
    title: "Easy online booking",
    text: "Reserve your slot in seconds, anytime.",
  },
  {
    icon: Scissors,
    title: "Expert stylists",
    text: "Skilled professionals for hair, skin & bridal.",
  },
  {
    icon: ShieldCheck,
    title: "Safe & secure",
    text: "Your details stay private with us.",
  },
]

export function AuthShell({ children }: { children: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-[#fdf8f5] via-[#fbf1ec] to-[#fdf8f5]">
      {/* Decorative background glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -left-24 size-80 rounded-full bg-[#f3d9de]/60 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -bottom-24 size-80 rounded-full bg-[#f7e3d3]/60 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
        <div className="grid overflow-hidden rounded-3xl bg-white shadow-xl shadow-[#b4536b]/10 ring-1 ring-[#f0e1d9] lg:grid-cols-[1.05fr_1fr]">
          {/* Visual side (desktop only) */}
          <div className="relative hidden min-h-[620px] overflow-hidden p-10 text-white lg:flex lg:flex-col lg:justify-between">
            <Image
              src="/banner.jpg"
              alt=""
              fill
              sizes="50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-br from-[#8f3a52]/95 via-[#b4536b]/85 to-[#6d2a3f]/90" />

            <div className="relative">
              <Link
                href="/"
                className="inline-flex items-center gap-2.5"
                aria-label="SalonBook home"
              >
                <span className="flex size-10 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/30 backdrop-blur-sm">
                  <Scissors className="size-5" />
                </span>
                <span className="font-serif text-2xl font-bold tracking-tight">
                  SalonBook
                </span>
              </Link>

              <h2 className="mt-10 max-w-sm font-serif text-4xl leading-tight font-bold xl:text-5xl">
                Your beauty journey{" "}
                <span className="text-[#ffd9e3] italic">starts here.</span>
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/80">
                Join thousands of clients who book their favourite salon
                services online with SalonBook.
              </p>
            </div>

            <ul className="relative mt-10 flex flex-col gap-4">
              {perks.map((perk) => (
                <li key={perk.title} className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/25">
                    <perk.icon className="size-4" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold">{perk.title}</p>
                    <p className="text-xs text-white/75">{perk.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Form side */}
          <div className="flex flex-col justify-center px-6 py-10 sm:px-10 lg:px-12">
            {children}
          </div>
        </div>
      </div>
    </section>
  )
}
