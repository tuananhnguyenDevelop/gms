// View-model types for the trainer-booking page (PascalCase shape).

export type BookingMember = {
  MemberID: number
  FullName: string
  Phone: string
}

export type BookingSpecialty = {
  SpecialtyID: number
  Name: string
}

export type BookingTrainer = {
  TrainerID: number
  FullName: string
  Phone: string
  SpecialtyID: number
}

export type BookingPackage = {
  PackageID: number
  PackageName: string
  Duration: number
  SpecialtyID: number
}

export type BookingMembership = {
  MembershipID: number
  MemberID: number
  PackageID: number
  Status: string
}

export type BookingSchedule = {
  ScheduleID: number
  MemberID: number
  TrainerID: number
  Date: string
  StartTime: string
  EndTime: string
}
