// View-model types for the dashboard page (PascalCase shape).

export type DashboardMember = {
  MemberID: number
  FullName: string
  Phone: string
  RegisteredDate: string
}

export type DashboardSpecialty = {
  SpecialtyID: number
  Name: string
}

export type DashboardTrainer = {
  TrainerID: number
  FullName: string
  Phone: string
  SpecialtyID: number
}

export type DashboardPackage = {
  PackageID: number
  PackageName: string
  Duration: number
  SpecialtyID: number
}

export type DashboardMembership = {
  MembershipID: number
  MemberID: number
  PackageID: number
  StartDate: string
  EndDate: string
  Status: string
}

export type DashboardSchedule = {
  ScheduleID: number
  MemberID: number
  TrainerID: number
  Date: string
  StartTime: string
  EndTime: string
}
