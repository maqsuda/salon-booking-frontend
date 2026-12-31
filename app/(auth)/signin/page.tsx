import type { Metadata } from "next"

import { AuthShell } from "@/components/auth/auth-shell"
import { SignInForm } from "@/components/auth/signin-form"

export const metadata: Metadata = {
  title: "Sign In — SalonBook",
  description: "Sign in to your SalonBook account to manage your bookings.",
}

export default function SignInPage() {
  return (
    <main>
      <AuthShell>
        <SignInForm />
      </AuthShell>
    </main>
  )
}
