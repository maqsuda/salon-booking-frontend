import type { Metadata } from "next"

import { SignUpForm } from "@/components/auth/signup-form"
import { AuthShell } from "@/components/auth/auth-shell"
import { authClient } from "@/lib/auth-client"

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
