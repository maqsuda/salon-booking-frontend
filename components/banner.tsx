import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  CalendarCheck,
  Clock,
  Scissors,
  Sparkles,
  Star,
} from "lucide-react"

export function Banner() {
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-[#fdf8f5] via-[#fbf1ec] to-[#fdf8f5]">
      {/* Decorative background glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -right-24 size-96 rounded-full bg-[#f3d9de]/60 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 -left-24 size-96 rounded-full bg-[#f7e3d3]/60 blur-3xl"
      />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">
        {/* Left: text content */}
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#ecc9cf] bg-white/70 px-4 py-1.5 text-xs font-medium tracking-wide text-[#b4536b] uppercase shadow-sm backdrop-blur-sm">
            <Sparkles className="size-3.5" />
            Premium Salon &amp; Beauty Studio
          </span>

          <h1 className="mt-6 font-serif text-4xl leading-[1.1] font-bold tracking-tight text-[#3a2a2b] sm:text-5xl lg:text-6xl xl:text-7xl">
            Where Beauty Meets{" "}
            <span className="relative inline-block text-[#b4536b] italic">
              Elegance
              <svg
                aria-hidden
                viewBox="0 0 220 12"
                preserveAspectRatio="none"
                fill="none"
                className="absolute -bottom-2 left-0 h-2.5 w-full text-[#e7b3bf]"
              >
                <path
                  d="M3 9C50 3 150 2 217 7"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#6f5c5c] sm:text-lg">
            Book haircuts, coloring, spa care and bridal styling with expert
            stylists — all in one easy appointment.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <Link
              href="/services"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#b4536b] px-6 text-sm font-medium text-white shadow-md shadow-[#b4536b]/25 transition-colors hover:bg-[#9d4459] focus-visible:ring-2 focus-visible:ring-[#b4536b]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#fdf8f5] focus-visible:outline-none"
            >
              <CalendarCheck className="size-4" />
              Book Appointment
            </Link>
            <Link
              href="/services"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-[#e3cfc6] bg-white/70 px-6 text-sm font-medium text-[#3a2a2b] backdrop-blur-sm transition-colors hover:border-[#b4536b]/40 hover:bg-[#f7ebe5] hover:text-[#b4536b] focus-visible:ring-2 focus-visible:ring-[#b4536b]/40 focus-visible:outline-none"
            >
              Browse Services
              <ArrowRight className="size-4" />
            </Link>
          </div>

          {/* Trust row */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-[#6f5c5c] lg:justify-start">
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-0.5 text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-current" />
                ))}
              </span>
              <span>
                <strong className="font-semibold text-[#3a2a2b]">4.9/5</strong>{" "}
                from 2,000+ reviews
              </span>
            </div>
            <span className="hidden h-4 w-px bg-[#e3cfc6] sm:block" />
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-4 text-[#b4536b]" />
              Open Mon–Sat, 9AM–8PM
            </span>
          </div>
        </div>

        {/* Right: banner image */}
        <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
          {/* Offset decorative frame */}
          <div
            aria-hidden
            className="absolute -top-4 -right-4 hidden h-full w-full rounded-[2rem] border-2 border-[#e7b3bf]/60 sm:block"
          />

          <div className="relative overflow-hidden rounded-[2rem] bg-[#f4e6e0] shadow-xl shadow-[#b4536b]/10 ring-1 ring-[#f0e1d9]">
            <Image
              src="/banner.jpg"
              alt="Stylist blow-drying a client's hair in a bright modern salon"
              width={1200}
              height={800}
              preload
              fetchPriority="high"
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="h-72 w-full object-cover object-center sm:h-96 lg:h-[520px]"
            />
          </div>

          {/* Floating bookings card */}
          <div className="absolute -bottom-5 left-3 flex items-center gap-3 rounded-2xl border border-[#f0e1d9] bg-white/95 px-4 py-3 shadow-lg shadow-[#b4536b]/10 backdrop-blur-sm sm:left-6">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#f7e7e2] text-[#b4536b]">
              <Scissors className="size-5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-[#3a2a2b]">
                2,000+ Bookings
              </p>
              <p className="text-xs text-[#8b7a77]">
                Trusted by clients every month
              </p>
            </div>
          </div>

          {/* Floating rating chip */}
          <div className="absolute -top-4 right-4 hidden items-center gap-2 rounded-2xl border border-[#f0e1d9] bg-white/95 px-3.5 py-2.5 shadow-lg shadow-[#b4536b]/10 backdrop-blur-sm sm:flex">
            <Star className="size-4 fill-amber-400 text-amber-400" />
            <div>
              <p className="text-xs font-semibold text-[#3a2a2b]">4.9 Rating</p>
              <p className="text-[10px] text-[#8b7a77]">2,000+ Happy Clients</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
