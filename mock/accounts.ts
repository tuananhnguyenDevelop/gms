// Auth accounts derived from canonical members/trainers.
import { getMember, getTrainer } from "./data"
import type { SessionUser } from "@/types"

export type { Role, SessionUser } from "@/types"

type MockAccount = {
  username: string
  password: string
  user: SessionUser
}

function memberAccount(
  username: string,
  password: string,
  memberId: number
): MockAccount {
  const m = getMember(memberId)
  return {
    username,
    password,
    user: {
      username,
      role: "member",
      displayName: m?.fullName ?? `Hội viên #${memberId}`,
      memberId,
    },
  }
}

function trainerAccount(
  username: string,
  password: string,
  trainerId: number
): MockAccount {
  const t = getTrainer(trainerId)
  return {
    username,
    password,
    user: {
      username,
      role: "trainer",
      displayName: t?.fullName ?? `Trainer #${trainerId}`,
      trainerId,
    },
  }
}

export const mockAccounts: MockAccount[] = [
  {
    username: "admin",
    password: "admin123",
    user: {
      username: "admin",
      role: "admin",
      displayName: "Quản trị viên",
    },
  },
  memberAccount("member1", "123456", 1),
  memberAccount("member2", "123456", 2),
  trainerAccount("trainer1", "123456", 1),
  trainerAccount("trainer2", "123456", 2),
]
