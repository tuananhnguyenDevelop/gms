export type Role = "admin" | "member" | "trainer"

export type SessionUser = {
  username: string
  role: Role
  displayName: string
  memberId?: number
  trainerId?: number
}
