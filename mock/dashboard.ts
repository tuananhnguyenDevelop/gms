// Page-level adapter: shapes canonical data for app/page.tsx (dashboard).
import {
  members as canonicalMembers,
  specialties as canonicalSpecialties,
  trainers as canonicalTrainers,
  packages as canonicalPackages,
  memberships as canonicalMemberships,
  schedules as canonicalSchedules,
} from "./data"
import type {
  DashboardMember,
  DashboardSpecialty,
  DashboardTrainer,
  DashboardPackage,
  DashboardMembership,
  DashboardSchedule,
} from "@/types"

export type Member = DashboardMember
export type Specialty = DashboardSpecialty
export type Trainer = DashboardTrainer
export type Package = DashboardPackage
export type Membership = DashboardMembership
export type Schedule = DashboardSchedule

export const members: Member[] = canonicalMembers.map((m) => ({
  MemberID: m.id,
  FullName: m.fullName,
  Phone: m.phone,
  RegisteredDate: m.registeredDate,
}))

export const specialties: Specialty[] = canonicalSpecialties.map((s) => ({
  SpecialtyID: s.id,
  Name: s.name,
}))

export const trainers: Trainer[] = canonicalTrainers.map((t) => ({
  TrainerID: t.id,
  FullName: t.fullName,
  Phone: t.phone,
  SpecialtyID: t.specialtyId,
}))

export const packages: Package[] = canonicalPackages.map((p) => ({
  PackageID: p.id,
  PackageName: p.name,
  Duration: p.durationMinutes,
  SpecialtyID: p.specialtyId,
}))

export const memberships: Membership[] = canonicalMemberships.map((m) => ({
  MembershipID: m.id,
  MemberID: m.memberId,
  PackageID: m.packageId,
  StartDate: m.startDate,
  EndDate: m.endDate,
  Status: m.status,
}))

export const initialSchedules: Schedule[] = canonicalSchedules.map((s) => ({
  ScheduleID: s.id,
  MemberID: s.memberId,
  TrainerID: s.trainerId,
  Date: s.date,
  StartTime: s.startTime,
  EndTime: s.endTime,
}))
