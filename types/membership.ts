export type MembershipStatus = "Active" | "Expired"

export type Membership = {
  id: number
  memberId: number
  packageId: number
  startDate: string
  endDate: string
  status: MembershipStatus
}
