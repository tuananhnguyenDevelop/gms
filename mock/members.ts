// Page-level adapter: shapes canonical data for app/members/page.tsx.
import {
  members as canonicalMembers,
  memberships as canonicalMemberships,
  packages as canonicalPackages,
} from "./data"
import type { AdminMember } from "@/types"

export type Member = AdminMember

export const initialMembers: Member[] = canonicalMembers.map((m) => {
  const membership = canonicalMemberships.find(
    (ms) => ms.memberId === m.id && ms.status === "Active"
  )
  const pkg = membership
    ? canonicalPackages.find((p) => p.id === membership.packageId)
    : undefined

  return {
    memberID: m.id,
    fullName: m.fullName,
    dateOfBirth: m.dateOfBirth,
    gender: m.gender,
    phone: m.phone,
    address: m.address,
    membershipPackage: pkg?.name ?? "",
    expiryDate: membership?.endDate ?? "",
  }
})
