// Page-level adapter: shapes canonical data for app/trainers/page.tsx.
import {
  specialties as canonicalSpecialties,
  trainers as canonicalTrainers,
} from "./data"
import type { AdminTrainer } from "@/types"

export type Trainer = AdminTrainer

export const specialtyOptions: string[] = canonicalSpecialties.map(
  (s) => s.name
)

export const initialTrainers: Trainer[] = canonicalTrainers.map((t) => {
  const specialty = canonicalSpecialties.find(
    (s) => s.id === t.specialtyId
  )
  return {
    trainerID: t.id,
    fullName: t.fullName,
    phone: t.phone,
    email: t.email,
    specialty: specialty?.name ?? "",
    createdDate: t.createdDate,
    updatedDate: t.updatedDate,
  }
})
