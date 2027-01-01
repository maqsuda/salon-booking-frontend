import type { ReactNode } from "react"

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

      <div className="relative mx-auto flex w-full max-w-lg items-center px-4 py-10 sm:px-6 sm:py-14 lg:py-20">
        <div className="w-full rounded-3xl bg-white px-6 py-9 shadow-xl shadow-[#b4536b]/10 ring-1 ring-[#f0e1d9] sm:px-10 sm:py-11">
          {children}
        </div>
      </div>
    </section>
  )
}
