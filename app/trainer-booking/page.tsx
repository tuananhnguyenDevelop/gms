"use client"

import { useMemo, useState } from "react"
import { motion } from "framer-motion"
import { Search, Phone, Calendar, UserCheck } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"

type Member = {
  MemberID: number
  FullName: string
  Phone: string
}

type Specialty = {
  SpecialtyID: number
  Name: string
}

type Trainer = {
  TrainerID: number
  FullName: string
  Phone: string
  SpecialtyID: number
}

type Package = {
  PackageID: number
  PackageName: string
  Duration: number
  SpecialtyID: number
}

type Membership = {
  MembershipID: number
  MemberID: number
  PackageID: number
  Status: string
}

type Schedule = {
  ScheduleID: number
  MemberID: number
  TrainerID: number
  Date: string
  StartTime: string
  EndTime: string
}

type Booking = {
  memberName: string
  trainerName: string
  specialty: string
  packageName: string
  date: string
  startTime: string
  endTime: string
}

const members: Member[] = [
  {
    MemberID: 1,
    FullName: "Nguyen Van A",
    Phone: "0901234567",
  },
  {
    MemberID: 2,
    FullName: "Tran Thi B",
    Phone: "0912345678",
  },
]

const specialties: Specialty[] = [
  {
    SpecialtyID: 1,
    Name: "PT Gym",
  },
  {
    SpecialtyID: 2,
    Name: "Yoga",
  },
  {
    SpecialtyID: 3,
    Name: "Boxing",
  },
]

const trainers: Trainer[] = [
  {
    TrainerID: 1,
    FullName: "Trainer Minh",
    Phone: "0988111222",
    SpecialtyID: 1,
  },
  {
    TrainerID: 2,
    FullName: "Trainer Lan",
    Phone: "0977222333",
    SpecialtyID: 2,
  },
  {
    TrainerID: 3,
    FullName: "Trainer Khoa",
    Phone: "0966333444",
    SpecialtyID: 1,
  },
]

const packages: Package[] = [
  {
    PackageID: 1,
    PackageName: "PT Gym 60 phút",
    Duration: 60,
    SpecialtyID: 1,
  },
  {
    PackageID: 2,
    PackageName: "Yoga 90 phút",
    Duration: 90,
    SpecialtyID: 2,
  },
  {
    PackageID: 3,
    PackageName: "Boxing 45 phút",
    Duration: 45,
    SpecialtyID: 3,
  },
]

const memberships: Membership[] = [
  {
    MembershipID: 1,
    MemberID: 1,
    PackageID: 1,
    Status: "Active",
  },
  {
    MembershipID: 2,
    MemberID: 2,
    PackageID: 2,
    Status: "Active",
  },
]

const initialSchedules: Schedule[] = [
  {
    ScheduleID: 1,
    MemberID: 999,
    TrainerID: 1,
    Date: "2026-05-10",
    StartTime: "08:00",
    EndTime: "09:00",
  },
]

function timeToMinutes(time: string) {
  const [hours, minutes] = time.split(":").map(Number)
  return hours * 60 + minutes
}

function minutesToTime(totalMinutes: number) {
  const hours = Math.floor(totalMinutes / 60)
  const minutes = totalMinutes % 60

  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(
    2,
    "0"
  )}`
}

function addMinutes(startTime: string, duration: number) {
  return minutesToTime(timeToMinutes(startTime) + duration)
}

function isTrainerAvailable(
  trainerId: number,
  date: string,
  startTime: string,
  endTime: string,
  schedules: Schedule[]
) {
  return !schedules.some((schedule) => {
    if (schedule.TrainerID !== trainerId || schedule.Date !== date) {
      return false
    }

    return (
      timeToMinutes(startTime) < timeToMinutes(schedule.EndTime) &&
      timeToMinutes(endTime) > timeToMinutes(schedule.StartTime)
    )
  })
}

export default function BookingPage() {
  const [phone, setPhone] = useState("")
  const [specialtyId, setSpecialtyId] = useState("")
  const [date, setDate] = useState("")
  const [time, setTime] = useState("")
  const [searched, setSearched] = useState(false)

  const [schedules, setSchedules] =
    useState<Schedule[]>(initialSchedules)

  const [bookings, setBookings] = useState<Booking[]>([])

  const [filterDate, setFilterDate] = useState("")
  const [filterTime, setFilterTime] = useState("")

  const [page, setPage] = useState(1)

  const pageSize = 5

  const member = useMemo(() => {
    return members.find((m) => m.Phone === phone)
  }, [phone])

  const activeMembership = useMemo(() => {
    if (!member) return null

    return memberships.find(
      (membership) =>
        membership.MemberID === member.MemberID &&
        membership.Status === "Active"
    )
  }, [member])

  const memberPackage = useMemo(() => {
    if (!activeMembership) return null

    return packages.find(
      (pkg) => pkg.PackageID === activeMembership.PackageID
    )
  }, [activeMembership])

  const selectedPackage = useMemo(() => {
    if (!memberPackage || !specialtyId) return null

    if (memberPackage.SpecialtyID !== Number(specialtyId)) {
      return null
    }

    return memberPackage
  }, [memberPackage, specialtyId])

  const endTime = useMemo(() => {
    if (!selectedPackage || !time) return ""

    return addMinutes(time, selectedPackage.Duration)
  }, [selectedPackage, time])

  const availableTrainers = useMemo(() => {
    if (
      !specialtyId ||
      !date ||
      !time ||
      !selectedPackage ||
      !endTime
    ) {
      return []
    }

    return trainers.filter(
      (trainer) =>
        trainer.SpecialtyID === Number(specialtyId) &&
        isTrainerAvailable(
          trainer.TrainerID,
          date,
          time,
          endTime,
          schedules
        )
    )
  }, [
    specialtyId,
    date,
    time,
    selectedPackage,
    endTime,
    schedules,
  ])

  const filteredBookings = useMemo(() => {
    return bookings.filter(
      (booking) =>
        (!filterDate || booking.date === filterDate) &&
        (!filterTime || booking.startTime === filterTime)
    )
  }, [bookings, filterDate, filterTime])

  const totalPages = Math.max(
    1,
    Math.ceil(filteredBookings.length / pageSize)
  )

  const currentPage = Math.min(page, totalPages)

  const pagedBookings = filteredBookings.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  )

  const handleConfirmBooking = (trainer: Trainer) => {
    if (
      !member ||
      !selectedPackage ||
      !specialtyId ||
      !date ||
      !time ||
      !endTime
    ) {
      return
    }

    const specialty = specialties.find(
      (s) => s.SpecialtyID === Number(specialtyId)
    )

    const newSchedule: Schedule = {
      ScheduleID: schedules.length + 1,
      MemberID: member.MemberID,
      TrainerID: trainer.TrainerID,
      Date: date,
      StartTime: time,
      EndTime: endTime,
    }

    setSchedules((prev) => [...prev, newSchedule])

    setBookings((prev) => [
      ...prev,
      {
        memberName: member.FullName,
        trainerName: trainer.FullName,
        specialty: specialty?.Name || "",
        packageName: selectedPackage.PackageName,
        date,
        startTime: time,
        endTime,
      },
    ])

    setSearched(false)
  }

  return (
    <div className="min-h-screen bg-muted/30 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-2"
        >
          <h1 className="text-4xl font-bold">
            Quản Lý Đặt Lịch Huấn Luyện Viên Gym
          </h1>

          <p className="text-muted-foreground">
            Lễ tân tìm trainer rảnh theo StartTime - EndTime
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="rounded-2xl shadow-md lg:col-span-1">
            <CardHeader>
              <CardTitle>Form Đặt Lịch</CardTitle>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Số Điện Thoại Khách Hàng</Label>

                <Input
                  placeholder="Nhập số điện thoại"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              {member && (
                <div className="p-3 rounded-xl bg-green-50 border">
                  <p className="font-medium">{member.FullName}</p>

                  <p className="text-sm text-muted-foreground">
                    Đã tìm thấy hội viên
                  </p>
                </div>
              )}

              {memberPackage && (
                <div className="p-3 rounded-xl bg-blue-50 border space-y-1">
                  <p className="font-medium">
                    Gói hiện tại: {memberPackage.PackageName}
                  </p>

                  <p>
                    Thời lượng: {memberPackage.Duration} phút
                  </p>
                </div>
              )}

              <div className="space-y-2">
                <Label>Bộ Môn</Label>

                <Select
                  value={specialtyId}
                  onValueChange={setSpecialtyId}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Chọn bộ môn" />
                  </SelectTrigger>

                  <SelectContent>
                    {specialties.map((specialty) => (
                      <SelectItem
                        key={specialty.SpecialtyID}
                        value={String(specialty.SpecialtyID)}
                      >
                        {specialty.Name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {specialtyId &&
                memberPackage &&
                memberPackage.SpecialtyID !==
                  Number(specialtyId) && (
                  <div className="p-3 rounded-xl bg-red-50 border text-sm text-red-600">
                    Hội viên không có gói phù hợp với bộ môn này
                  </div>
                )}

              {selectedPackage && time && (
                <div className="p-3 rounded-xl bg-blue-50 border">
                  <p>
                    Khung giờ: {time} - {endTime}
                  </p>
                </div>
              )}

              <div className="space-y-2">
                <Label>Ngày Tập</Label>

                <Input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label>Giờ Bắt Đầu</Label>

                <Input
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                />
              </div>

              <Button
                className="w-full rounded-2xl"
                onClick={() => setSearched(true)}
                disabled={!selectedPackage}
              >
                <Search className="w-4 h-4 mr-2" />
                Tìm Huấn Luyện Viên Trống
              </Button>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-md lg:col-span-2">
            <CardHeader>
              <CardTitle>Huấn Luyện Viên Phù Hợp</CardTitle>
            </CardHeader>

            <CardContent>
              {!searched ? (
                <div className="text-center py-20 text-muted-foreground">
                  Tìm huấn luyện viên theo yêu cầu khách hàng
                </div>
              ) : availableTrainers.length === 0 ? (
                <div className="text-center py-20 text-red-500">
                  Không có huấn luyện viên trống
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {availableTrainers.map((trainer) => (
                    <motion.div
                      key={trainer.TrainerID}
                      whileHover={{ scale: 1.02 }}
                      className="border rounded-2xl p-4 shadow-sm bg-background"
                    >
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h3 className="font-semibold text-lg">
                            {trainer.FullName}
                          </h3>

                          <p className="text-sm text-muted-foreground">
                            {trainer.Phone}
                          </p>
                        </div>

                        <span className="inline-flex items-center rounded-full bg-primary px-2.5 py-0.5 text-xs font-medium text-primary-foreground">
                          Sẵn sàng
                        </span>
                      </div>

                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2">
                          <Phone className="w-4 h-4" />
                          Gọi điện xác nhận trainer
                        </div>

                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          {date} | {time} - {endTime}
                        </div>

                        <div className="flex items-center gap-2">
                          <UserCheck className="w-4 h-4" />
                          Có thể đặt lịch
                        </div>
                      </div>

                      <Button
                        className="w-full mt-4 rounded-2xl"
                        onClick={() =>
                          handleConfirmBooking(trainer)
                        }
                      >
                        Xác Nhận Đặt Lịch
                      </Button>
                    </motion.div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <Card className="rounded-2xl shadow-md">
          <CardHeader>
            <CardTitle>Lịch Huấn Luyện Viên</CardTitle>
          </CardHeader>

          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                type="date"
                value={filterDate}
                onChange={(e) => {
                  setFilterDate(e.target.value)
                  setPage(1)
                }}
              />

              <Input
                type="time"
                value={filterTime}
                onChange={(e) => {
                  setFilterTime(e.target.value)
                  setPage(1)
                }}
              />
            </div>

            <div className="overflow-x-auto rounded-2xl border">
              <table className="w-full text-sm">
                <thead className="bg-muted">
                  <tr>
                    <th className="p-3 text-left">Hội viên</th>
                    <th className="p-3 text-left">Trainer</th>
                    <th className="p-3 text-left">Bộ môn</th>
                    <th className="p-3 text-left">Gói tập</th>
                    <th className="p-3 text-left">Ngày</th>
                    <th className="p-3 text-left">Bắt đầu</th>
                    <th className="p-3 text-left">Kết thúc</th>
                  </tr>
                </thead>

                <tbody>
                  {pagedBookings.length === 0 ? (
                    <tr>
                      <td
                        colSpan={7}
                        className="p-6 text-center text-muted-foreground"
                      >
                        Chưa có lịch đặt
                      </td>
                    </tr>
                  ) : (
                    pagedBookings.map((booking, index) => (
                      <tr key={index} className="border-t">
                        <td className="p-3">
                          {booking.memberName}
                        </td>

                        <td className="p-3">
                          {booking.trainerName}
                        </td>

                        <td className="p-3">
                          {booking.specialty}
                        </td>

                        <td className="p-3">
                          {booking.packageName}
                        </td>

                        <td className="p-3">{booking.date}</td>

                        <td className="p-3">
                          {booking.startTime}
                        </td>

                        <td className="p-3">
                          {booking.endTime}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {filteredBookings.length > pageSize && (
              <Pagination>
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious
                      href="#"
                      onClick={(e) => {
                        e.preventDefault()
                        setPage((prev) =>
                          Math.max(1, prev - 1)
                        )
                      }}
                    />
                  </PaginationItem>

                  {Array.from(
                    { length: totalPages },
                    (_, i) => i + 1
                  ).map((p) => (
                    <PaginationItem key={p}>
                      <PaginationLink
                        href="#"
                        isActive={p === currentPage}
                        onClick={(e) => {
                          e.preventDefault()
                          setPage(p)
                        }}
                      >
                        {p}
                      </PaginationLink>
                    </PaginationItem>
                  ))}

                  <PaginationItem>
                    <PaginationNext
                      href="#"
                      onClick={(e) => {
                        e.preventDefault()
                        setPage((prev) =>
                          Math.min(totalPages, prev + 1)
                        )
                      }}
                    />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}