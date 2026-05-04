// Canonical, single source of truth for all mock data.
// All page-level mock files derive their shapes from these arrays
// to guarantee consistency across the app.
import type {
  Specialty,
  Member,
  Trainer,
  Package,
  Membership,
  Schedule,
} from "@/types"

export type {
  Specialty,
  Member,
  Trainer,
  Package,
  Membership,
  Schedule,
} from "@/types"

export const specialties: Specialty[] = [
  { id: 1, name: "PT Gym" },
  { id: 2, name: "Yoga" },
  { id: 3, name: "Boxing" },
]

export const members: Member[] = [
  {
    id: 1,
    fullName: "Nguyen Van A",
    phone: "0901234567",
    dateOfBirth: "1998-05-10",
    gender: "Nam",
    address: "Quận 1, TP.HCM",
    registeredDate: "2026-01-15",
  },
  {
    id: 2,
    fullName: "Tran Thi B",
    phone: "0912345678",
    dateOfBirth: "1995-08-22",
    gender: "Nữ",
    address: "Thủ Đức, TP.HCM",
    registeredDate: "2026-02-20",
  },
]

export const trainers: Trainer[] = [
  {
    id: 1,
    fullName: "Trainer Minh",
    phone: "0988111222",
    email: "trainer.minh@gym.com",
    specialtyId: 1,
    createdDate: "2026-01-10",
    updatedDate: "2026-05-01",
  },
  {
    id: 2,
    fullName: "Trainer Lan",
    phone: "0977222333",
    email: "trainer.lan@gym.com",
    specialtyId: 2,
    createdDate: "2026-02-15",
    updatedDate: "2026-05-01",
  },
  {
    id: 3,
    fullName: "Trainer Khoa",
    phone: "0966333444",
    email: "trainer.khoa@gym.com",
    specialtyId: 1,
    createdDate: "2026-03-01",
    updatedDate: "2026-05-01",
  },
]

export const packages: Package[] = [
  { id: 1, name: "PT Gym 60 phút", durationMinutes: 60, specialtyId: 1 },
  { id: 2, name: "Yoga 90 phút", durationMinutes: 90, specialtyId: 2 },
  { id: 3, name: "Boxing 45 phút", durationMinutes: 45, specialtyId: 3 },
]

export const memberships: Membership[] = [
  {
    id: 1,
    memberId: 1,
    packageId: 1,
    startDate: "2026-04-01",
    endDate: "2027-05-10",
    status: "Active",
  },
  {
    id: 2,
    memberId: 2,
    packageId: 2,
    startDate: "2026-03-15",
    endDate: "2026-12-22",
    status: "Active",
  },
]

export const schedules: Schedule[] = [
  {
    id: 1,
    memberId: 1,
    trainerId: 1,
    date: "2026-05-10",
    startTime: "08:00",
    endTime: "09:00",
  },
  {
    id: 2,
    memberId: 2,
    trainerId: 2,
    date: "2026-05-12",
    startTime: "10:00",
    endTime: "11:30",
  },
  {
    id: 3,
    memberId: 1,
    trainerId: 1,
    date: "2026-05-15",
    startTime: "07:00",
    endTime: "08:00",
  },
]

// Helpers — encourage joins instead of duplicating data on entities.
export function getSpecialty(id: number): Specialty | undefined {
  return specialties.find((s) => s.id === id)
}

export function getMember(id: number): Member | undefined {
  return members.find((m) => m.id === id)
}

export function getTrainer(id: number): Trainer | undefined {
  return trainers.find((t) => t.id === id)
}

export function getPackage(id: number): Package | undefined {
  return packages.find((p) => p.id === id)
}

export function getActiveMembership(memberId: number): Membership | undefined {
  return memberships.find(
    (m) => m.memberId === memberId && m.status === "Active"
  )
}
