"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  Camera,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Phone,
  User,
  UserPlus,
  X,
} from "lucide-react"

import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { authClient } from "@/lib/auth-client"

type SignUpFormData = {
  name: string
  email: string
  phone: string
  password: string
  confirmPassword: string
  agreeToTerms: boolean
  photo: File | null
}

const inputClass =
  "h-11 rounded-xl border-[#e3cfc6] bg-white px-4 text-sm text-[#3a2a2b] placeholder:text-[#a89693] dark:bg-white focus-visible:border-[#b4536b] focus-visible:ring-[#b4536b]/20"

const checkboxClass =
  "size-[18px] border-[#d9c3ba] bg-white dark:bg-white data-checked:border-[#b4536b] data-checked:bg-[#b4536b] dark:data-checked:bg-[#b4536b] data-checked:text-white"

export function SignUpForm() {
  const [form, setForm] = React.useState<SignUpFormData>({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    agreeToTerms: false,
    photo: null,
  })



  const router = useRouter()
  const [showPassword, setShowPassword] = React.useState(false)
  const [photoPreview, setPhotoPreview] = React.useState<string | null>(null)
  const [error, setError] = React.useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const fileInputRef = React.useRef<HTMLInputElement>(null)

  // Release the previous preview URL whenever it changes / on unmount
  React.useEffect(() => {
    return () => {
      if (photoPreview) URL.revokeObjectURL(photoPreview)
    }
  }, [photoPreview])

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setError(null)
  }

  const handlePhotoChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith("image/")) {
      setError("Please choose a valid image file (JPG, PNG or WebP).")
      event.target.value = ""
      return
    }

    if (file.size > 2 * 1024 * 1024) {
      setError("Photo must be 2MB or smaller.")
      event.target.value = ""
      return
    }

    setForm((prev) => ({ ...prev, photo: file }))
    setPhotoPreview(URL.createObjectURL(file))
    setError(null)
  }

  const handleRemovePhoto = () => {
    setForm((prev) => ({ ...prev, photo: null }))
    setPhotoPreview(null)
    if (fileInputRef.current) fileInputRef.current.value = ""
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(null)

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match. Please try again.")
      return
    }

    if (!form.agreeToTerms) {
      setError("Please accept the Terms & Conditions to continue.")
      return
    }

    setIsSubmitting(true)

    // 1. Upload the profile photo first (if selected) to get a hosted URL
    let imageUrl: string | undefined
    if (form.photo) {
      const uploadData = new FormData()
      uploadData.append("file", form.photo)

      const uploadResponse = await fetch("/api/upload/avatar", {
        method: "POST",
        body: uploadData,
      })
      const uploadResult = await uploadResponse.json().catch(() => null)

      if (!uploadResponse.ok || !uploadResult?.url) {
        setIsSubmitting(false)
        setError(
          uploadResult?.error ??
            "Photo upload failed. Please try again."
        )
        return
      }

      imageUrl = uploadResult.url
    }

    // 2. Create the Better Auth account with the uploaded photo URL
    const { data, error: signUpError } = await authClient.signUp.email({
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      password: form.password,
      ...(imageUrl ? { image: imageUrl } : {}),
      callbackURL: "/signin",
    })

    setIsSubmitting(false)

    if (signUpError) {
      setError(signUpError.message ?? "Sign up failed. Please try again.")
      return
    }

    console.log("Signed up successfully:", data)
    router.push("/signin")
  }

  return (
    <>
      <div>
        <p className="text-xs font-semibold tracking-[0.2em] text-[#b4536b] uppercase">
          Join us today
        </p>
        <h1 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#3a2a2b] sm:text-4xl">
          Create Your Account
        </h1>
        <p className="mt-2 text-sm text-[#7a6866]">
          Sign up to book appointments and manage your schedule.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
        {/* Profile photo */}
        <div className="flex flex-col items-center gap-2">
          <div className="relative">
            <div className="relative flex size-24 items-center justify-center overflow-hidden rounded-full border-2 border-dashed border-[#e3cfc6] bg-[#fdf3f5] text-[#b4536b]">
              {photoPreview ? (
                <Image
                  src={photoPreview}
                  alt="Profile photo preview"
                  fill
                  unoptimized
                  className="object-cover"
                />
              ) : (
                <User className="size-9" />
              )}
            </div>
            {photoPreview && (
              <button
                type="button"
                onClick={handleRemovePhoto}
                aria-label="Remove photo"
                className="absolute -top-0.5 -right-0.5 flex size-7 items-center justify-center rounded-full border border-[#f0e1d9] bg-white text-[#7a6866] shadow-sm transition-colors hover:bg-red-50 hover:text-red-500"
              >
                <X className="size-3.5" />
              </button>
            )}
          </div>

          <input
            ref={fileInputRef}
            id="signup-photo"
            name="photo"
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={handlePhotoChange}
            className="sr-only"
          />
          <label
            htmlFor="signup-photo"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-semibold text-[#b4536b] underline-offset-4 hover:underline"
          >
            <Camera className="size-3.5" />
            {form.photo ? "Change Photo" : "Upload Profile Photo"}
          </label>
          <p className="-mt-1 text-[11px] text-[#8b7a77]">
            Optional · JPG, PNG or WebP up to 2MB
          </p>
        </div>

        {/* Full name */}
        <div className="flex flex-col gap-2">
          <Label htmlFor="signup-name" className="text-[#3a2a2b]">
            Full Name
          </Label>
          <div className="relative">
            <User className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#a89693]" />
            <Input
              id="signup-name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. Ayesha Rahman"
              autoComplete="name"
              required
              className={`${inputClass} pl-10`}
            />
          </div>
        </div>

        {/* Email */}
        <div className="flex flex-col gap-2">
          <Label htmlFor="signup-email" className="text-[#3a2a2b]">
            Email Address
          </Label>
          <div className="relative">
            <Mail className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#a89693]" />
            <Input
              id="signup-email"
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

        {/* Phone */}
        <div className="flex flex-col gap-2">
          <Label htmlFor="signup-phone" className="text-[#3a2a2b]">
            Phone Number
          </Label>
          <div className="relative">
            <Phone className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#a89693]" />
            <Input
              id="signup-phone"
              name="phone"
              type="tel"
              value={form.phone}
              onChange={handleChange}
              placeholder="+880 1XXX-XXXXXX"
              autoComplete="tel"
              required
              className={`${inputClass} pl-10`}
            />
          </div>
        </div>

        {/* Password */}
        <div className="flex flex-col gap-2">
          <Label htmlFor="signup-password" className="text-[#3a2a2b]">
            Password
          </Label>
          <div className="relative">
            <Lock className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#a89693]" />
            <Input
              id="signup-password"
              name="password"
              type={showPassword ? "text" : "password"}
              value={form.password}
              onChange={handleChange}
              placeholder="Create a password (min. 8 characters)"
              autoComplete="new-password"
              minLength={8}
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

        {/* Confirm password */}
        <div className="flex flex-col gap-2">
          <Label htmlFor="signup-confirm-password" className="text-[#3a2a2b]">
            Confirm Password
          </Label>
          <div className="relative">
            <Lock className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#a89693]" />
            <Input
              id="signup-confirm-password"
              name="confirmPassword"
              type={showPassword ? "text" : "password"}
              value={form.confirmPassword}
              onChange={handleChange}
              placeholder="Re-enter your password"
              autoComplete="new-password"
              required
              className={`${inputClass} pl-10`}
            />
          </div>
        </div>

        {/* Terms */}
        <label
          htmlFor="signup-terms"
          className="flex w-fit cursor-pointer items-start gap-2 text-sm leading-snug text-[#6f5c5c] select-none"
        >
          <Checkbox
            id="signup-terms"
            name="agreeToTerms"
            checked={form.agreeToTerms}
            onCheckedChange={(checked) => {
              setForm((prev) => ({
                ...prev,
                agreeToTerms: checked === true,
              }))
              setError(null)
            }}
            className={`${checkboxClass} mt-0.5`}
          />
          <span>
            I agree to the{" "}
            <Link
              href="/terms"
              className="font-medium text-[#b4536b] underline-offset-4 hover:underline"
            >
              Terms &amp; Conditions
            </Link>{" "}
            and{" "}
            <Link
              href="/privacy"
              className="font-medium text-[#b4536b] underline-offset-4 hover:underline"
            >
              Privacy Policy
            </Link>
          </span>
        </label>

        {error && (
          <p
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-600"
          >
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#b4536b] px-6 text-sm font-medium text-white shadow-md shadow-[#b4536b]/25 transition-colors hover:bg-[#9d4459] focus-visible:ring-2 focus-visible:ring-[#b4536b]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-white focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60"
        >
          <UserPlus className="size-4" />
          {isSubmitting ? "Creating Account..." : "Create Account"}
        </button>
      </form>

      {/* Toggle to Sign In */}
      <p className="mt-8 text-center text-sm text-[#7a6866]">
        Already have an account?{" "}
        <Link
          href="/signin"
          className="font-semibold text-[#b4536b] underline-offset-4 hover:underline"
        >
          Sign In
        </Link>
      </p>
    </>
  )
}
