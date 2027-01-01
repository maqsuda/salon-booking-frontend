"use client"

import * as React from "react"
import Link from "next/link"
import { Eye, EyeOff, Lock, LogIn, Mail } from "lucide-react"

import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { authClient } from "@/lib/auth-client"

type SignInFormData = {
  email: string
  password: string
  remember: boolean
}

const inputClass =
  "h-11 rounded-xl border-[#e3cfc6] bg-white px-4 text-sm text-[#3a2a2b] placeholder:text-[#a89693] dark:bg-white focus-visible:border-[#b4536b] focus-visible:ring-[#b4536b]/20"

const checkboxClass =
  "size-[18px] border-[#d9c3ba] bg-white dark:bg-white data-checked:border-[#b4536b] data-checked:bg-[#b4536b] dark:data-checked:bg-[#b4536b] data-checked:text-white"

export function SignInForm() {
  const [form, setForm] = React.useState<SignInFormData>({
    email: "",
    password: "",
    remember: false,
  })
  const [showPassword, setShowPassword] = React.useState(false)
  const [submitted, setSubmitted] = React.useState<SignInFormData | null>(null)

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = event.target
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }))
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    // Collect the form data (backend integration will go here later)
    const collected: SignInFormData = {
      email: form.email.trim(),
      password: form.password,
      remember: form.remember,
    }
    const { data, error } = await authClient.signIn.email({
      email: form.email.trim(), // required, The email address of the user.
      password: form.password, // required, The password of the user. It should be at least 8 characters long and max 128 by default.
      rememberMe: true, // If false, the user will be signed out when the browser is closed. (optional) (default: true)
      callbackURL: "/", // An optional URL to redirect to after the user signs in. (optional)
    })

    console.log("Sign In Form Data:", collected)
    setSubmitted(collected)
  }

  return (
    <>
      <div>
        <p className="text-xs font-semibold tracking-[0.2em] text-[#b4536b] uppercase">
          Welcome back
        </p>
        <h1 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#3a2a2b] sm:text-4xl">
          Sign In to Your Account
        </h1>
        <p className="mt-2 text-sm text-[#7a6866]">
          Enter your details below to access your bookings.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-5">
        {/* Email */}
        <div className="flex flex-col gap-2">
          <Label htmlFor="signin-email" className="text-[#3a2a2b]">
            Email Address
          </Label>
          <div className="relative">
            <Mail className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#a89693]" />
            <Input
              id="signin-email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              autoComplete="email"
              required
              className={`${inputClass} pl-10`}
            />
          </div>
        </div>

        {/* Password */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <Label htmlFor="signin-password" className="text-[#3a2a2b]">
              Password
            </Label>
            <Link
              href="/forgot-password"
              className="text-xs font-medium text-[#b4536b] underline-offset-4 hover:underline"
            >
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <Lock className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#a89693]" />
            <Input
              id="signin-password"
              name="password"
              type={showPassword ? "text" : "password"}
              value={form.password}
              onChange={handleChange}
              placeholder="Enter your password"
              autoComplete="current-password"
              required
              className={`${inputClass} pr-11 pl-10`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute top-1/2 right-3 -translate-y-1/2 text-[#a89693] transition-colors hover:text-[#b4536b]"
            >
              {showPassword ? (
                <EyeOff className="size-4" />
              ) : (
                <Eye className="size-4" />
              )}
            </button>
          </div>
        </div>

        {/* Remember me */}
        <label
          htmlFor="signin-remember"
          className="flex w-fit cursor-pointer items-center gap-2 text-sm text-[#6f5c5c] select-none"
        >
          <Checkbox
            id="signin-remember"
            name="remember"
            checked={form.remember}
            onCheckedChange={(checked) =>
              setForm((prev) => ({ ...prev, remember: checked === true }))
            }
            className={checkboxClass}
          />
          Remember me
        </label>

        <button
          type="submit"
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#b4536b] px-6 text-sm font-medium text-white shadow-md shadow-[#b4536b]/25 transition-colors hover:bg-[#9d4459] focus-visible:ring-2 focus-visible:ring-[#b4536b]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-white focus-visible:outline-none"
        >
          <LogIn className="size-4" />
          Sign In
        </button>
      </form>

      {submitted && (
        <div
          role="status"
          className="mt-5 rounded-xl border border-[#f0d7de] bg-[#fdf3f5] p-3.5 text-xs text-[#7a3b4c]"
        >
          <p className="font-semibold">Form data collected ✅</p>
          <p className="mt-1 leading-relaxed">
            Open the browser console to see the submitted data.
          </p>
        </div>
      )}

      {/* Toggle to Sign Up */}
      <p className="mt-8 text-center text-sm text-[#7a6866]">
        Don&apos;t have an account?{" "}
        <Link
          href="/signup"
          className="font-semibold text-[#b4536b] underline-offset-4 hover:underline"
        >
          Sign Up
        </Link>
      </p>
    </>
  )
}
