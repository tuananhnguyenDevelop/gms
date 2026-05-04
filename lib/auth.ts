"use client"

import * as React from "react"
import { mockAccounts } from "@/mock/accounts"
import type { Role, SessionUser } from "@/types"

export type { Role, SessionUser }

const STORAGE_KEY = "gms.session"

export function authenticate(
  username: string,
  password: string
): SessionUser | null {
  const account = mockAccounts.find(
    (a) => a.username === username && a.password === password
  )
  return account ? account.user : null
}

export function setSession(user: SessionUser): void {
  if (typeof window === "undefined") return
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
}

export function getSession(): SessionUser | null {
  if (typeof window === "undefined") return null
  const raw = window.localStorage.getItem(STORAGE_KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw) as SessionUser
  } catch {
    return null
  }
}

export function clearSession(): void {
  if (typeof window === "undefined") return
  window.localStorage.removeItem(STORAGE_KEY)
}

export function useSession(): {
  user: SessionUser | null
  loading: boolean
} {
  const [user, setUser] = React.useState<SessionUser | null>(null)
  const [loading, setLoading] = React.useState<boolean>(true)

  React.useEffect(() => {
    setUser(getSession())
    setLoading(false)
  }, [])

  return { user, loading }
}
