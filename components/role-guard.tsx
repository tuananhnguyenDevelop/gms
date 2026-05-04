"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { useSession, type Role } from "@/lib/auth"

export function RoleGuard({
  allow,
  children,
}: {
  allow: Role[]
  children: React.ReactNode
}): React.JSX.Element {
  const { user, loading } = useSession()
  const router = useRouter()

  React.useEffect(() => {
    if (loading) return
    if (!user) {
      router.replace("/login")
      return
    }
    if (!allow.includes(user.role)) {
      router.replace("/")
    }
  }, [loading, user, allow, router])

  if (loading || !user || !allow.includes(user.role)) {
    return (
      <div className="min-h-screen flex items-center justify-center text-slate-500">
        Đang tải...
      </div>
    )
  }

  return <>{children}</>
}
