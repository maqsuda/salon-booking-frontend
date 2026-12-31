import type { Metadata } from "next"

import { AuthShell } from "@/components/auth/auth-shell"
import { SignUpForm } from "@/components/auth/signup-form"

export const metadata: Metadata = {
  title: "Sign Up — SalonBook",
  description: "Create a SalonBook account to book salon services online.",
}

export default function SignUpPage() {
  return (
    <main>
      <AuthShell>
        <SignUpForm />
      </AuthShell>
    </main>
  )
}
