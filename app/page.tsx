"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { clearSession, useSession, type SessionUser } from "@/lib/auth"
import {
  initialSchedules,
  members,
  memberships,
  packages,
  specialties,
  trainers,
} from "@/mock/dashboard"

type DashboardStat = {
  title: string
  value: string
  description: string
  icon: string
}

export default function GymDashboard(): React.JSX.Element {
  const { user, loading } = useSession()
  const router = useRouter()

  React.useEffect(() => {
    if (!loading && !user) {
      router.replace("/login")
    }
  }, [loading, user, router])

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center text-slate-500">
        Đang tải...
      </div>
    )
  }

  const handleLogout = () => {
    clearSession()
    router.push("/login")
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto max-w-7xl space-y-8">
        <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              Gym Management Dashboard
            </h1>
            <p className="mt-1 text-slate-600">
              Xin chào,{" "}
              <span className="font-medium">{user.displayName}</span>{" "}
              <span className="ml-2 inline-flex items-center rounded-full bg-slate-200 px-2 py-0.5 text-xs uppercase">
                {user.role}
              </span>
            </p>
          </div>

          <Button onClick={handleLogout} className="rounded-2xl px-5 py-2">
            Logout
          </Button>
        </header>

        {user.role === "admin" && <AdminDashboard />}
        {user.role === "member" && <MemberDashboard user={user} />}
        {user.role === "trainer" && <TrainerDashboard user={user} />}
      </div>
    </div>
  )
}

function AdminDashboard(): React.JSX.Element {
  const stats: DashboardStat[] = [
    {
      title: "Tổng số hội viên",
      value: "1,248",
      description: "+12% so với tháng trước",
      icon: "👥",
    },
    {
      title: "Tổng số huấn luyện viên",
      value: "42",
      description: "+3 nhân sự mới",
      icon: "🏋️",
    },
    {
      title: "Tổng số gói tập",
      value: "18",
      description: "Đang kinh doanh",
      icon: "📦",
    },
    {
      title: "Hội viên đang hoạt động",
      value: "987",
      description: "79% tổng hội viên",
      icon: "✅",
    },
    {
      title: "Gói tập sắp hết hạn",
      value: "76",
      description: "Cần gia hạn trong 7 ngày",
      icon: "⏰",
    },
    {
      title: "Tổng doanh thu",
      value: "₫485,000,000",
      description: "+18% tháng này",
      icon: "💰",
    },
  ]

  return (
    <>
      <div className="flex flex-wrap gap-2">
        <Button asChild className="rounded-2xl px-5 py-2">
          <Link href="/members">+ Thêm hội viên mới</Link>
        </Button>
        <Button asChild className="rounded-2xl px-5 py-2">
          <Link href="/trainers">+ Thêm huấn luyện viên mới</Link>
        </Button>
        <Button asChild className="rounded-2xl px-5 py-2">
          <Link href="/trainer-booking">+ Đặt lịch huấn luyện viên</Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((stat, index) => (
          <Card
            key={index}
            className="rounded-2xl border shadow-sm transition-all hover:shadow-lg"
          >
            <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-3">
              <div>
                <CardTitle className="text-sm font-medium text-slate-500">
                  {stat.title}
                </CardTitle>
                <CardDescription className="mt-2 text-3xl font-bold text-slate-900">
                  {stat.value}
                </CardDescription>
              </div>
              <div className="rounded-2xl bg-slate-100 p-3 text-3xl">
                {stat.icon}
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm font-medium text-green-600">
                {stat.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  )
}

function MemberDashboard({ user }: { user: SessionUser }): React.JSX.Element {
  const member = members.find((m) => m.MemberID === user.memberId)
  const membership = memberships.find(
    (m) => m.MemberID === user.memberId && m.Status === "Active"
  )
  const pkg = membership
    ? packages.find((p) => p.PackageID === membership.PackageID)
    : null
  const specialty = pkg
    ? specialties.find((s) => s.SpecialtyID === pkg.SpecialtyID)
    : null

  const mySchedules = initialSchedules
    .filter((s) => s.MemberID === user.memberId)
    .sort((a, b) =>
      `${a.Date} ${a.StartTime}`.localeCompare(`${b.Date} ${b.StartTime}`)
    )

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <Card className="rounded-2xl shadow-sm lg:col-span-1">
        <CardHeader>
          <CardTitle>Thông tin hội viên</CardTitle>
          <CardDescription>Chi tiết tài khoản của bạn</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <Row label="Họ tên" value={member?.FullName ?? "—"} />
          <Row label="Số điện thoại" value={member?.Phone ?? "—"} />
          <Row label="Ngày đăng ký" value={member?.RegisteredDate ?? "—"} />
        </CardContent>
      </Card>

      <Card className="rounded-2xl shadow-sm lg:col-span-2">
        <CardHeader>
          <CardTitle>Gói tập hiện tại</CardTitle>
          <CardDescription>Thông tin gói tập đang sử dụng</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          {pkg ? (
            <>
              <Row label="Tên gói" value={pkg.PackageName} />
              <Row label="Bộ môn" value={specialty?.Name ?? "—"} />
              <Row label="Thời lượng" value={`${pkg.Duration} phút/buổi`} />
              <Row label="Bắt đầu" value={membership?.StartDate ?? "—"} />
              <Row label="Kết thúc" value={membership?.EndDate ?? "—"} />
              <Row label="Trạng thái" value={membership?.Status ?? "—"} />
            </>
          ) : (
            <p className="text-muted-foreground">
              Bạn chưa có gói tập nào đang hoạt động.
            </p>
          )}
        </CardContent>
      </Card>

      <Card className="rounded-2xl shadow-sm lg:col-span-3">
        <CardHeader>
          <CardTitle>Lịch tập với huấn luyện viên</CardTitle>
          <CardDescription>
            Các buổi tập đã được đặt với huấn luyện viên
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ScheduleTable
            headers={[
              "Huấn luyện viên",
              "Bộ môn",
              "Ngày",
              "Bắt đầu",
              "Kết thúc",
            ]}
            rows={mySchedules.map((s) => {
              const trainer = trainers.find(
                (t) => t.TrainerID === s.TrainerID
              )
              const sp = trainer
                ? specialties.find(
                    (x) => x.SpecialtyID === trainer.SpecialtyID
                  )
                : null
              return {
                key: s.ScheduleID,
                cols: [
                  trainer?.FullName ?? "—",
                  sp?.Name ?? "—",
                  s.Date,
                  s.StartTime,
                  s.EndTime,
                ],
              }
            })}
            emptyMessage="Chưa có lịch tập nào"
          />
        </CardContent>
      </Card>
    </div>
  )
}

function TrainerDashboard({
  user,
}: {
  user: SessionUser
}): React.JSX.Element {
  const trainer = trainers.find((t) => t.TrainerID === user.trainerId)
  const specialty = trainer
    ? specialties.find((s) => s.SpecialtyID === trainer.SpecialtyID)
    : null

  const mySchedules = initialSchedules
    .filter((s) => s.TrainerID === user.trainerId)
    .sort((a, b) =>
      `${a.Date} ${a.StartTime}`.localeCompare(`${b.Date} ${b.StartTime}`)
    )

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <Card className="rounded-2xl shadow-sm lg:col-span-1">
        <CardHeader>
          <CardTitle>Thông tin huấn luyện viên</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <Row label="Họ tên" value={trainer?.FullName ?? "—"} />
          <Row label="Số điện thoại" value={trainer?.Phone ?? "—"} />
          <Row label="Bộ môn" value={specialty?.Name ?? "—"} />
          <Row
            label="Tổng buổi sắp tới"
            value={String(mySchedules.length)}
          />
        </CardContent>
      </Card>

      <Card className="rounded-2xl shadow-sm lg:col-span-2">
        <CardHeader>
          <CardTitle>Lịch dạy</CardTitle>
          <CardDescription>Các buổi dạy đã được lên lịch</CardDescription>
        </CardHeader>
        <CardContent>
          <ScheduleTable
            headers={["Hội viên", "Ngày", "Bắt đầu", "Kết thúc"]}
            rows={mySchedules.map((s) => {
              const m = members.find((x) => x.MemberID === s.MemberID)
              return {
                key: s.ScheduleID,
                cols: [
                  m?.FullName ?? `Hội viên #${s.MemberID}`,
                  s.Date,
                  s.StartTime,
                  s.EndTime,
                ],
              }
            })}
            emptyMessage="Chưa có buổi dạy nào"
          />
        </CardContent>
      </Card>
    </div>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between border-b last:border-b-0 py-2">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  )
}

function ScheduleTable({
  rows,
  headers,
  emptyMessage,
}: {
  rows: { key: number | string; cols: string[] }[]
  headers: string[]
  emptyMessage: string
}) {
  return (
    <div className="overflow-x-auto rounded-2xl border">
      <table className="w-full text-sm">
        <thead className="bg-muted">
          <tr>
            {headers.map((h) => (
              <th key={h} className="p-3 text-left">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td
                colSpan={headers.length}
                className="p-6 text-center text-muted-foreground"
              >
                {emptyMessage}
              </td>
            </tr>
          ) : (
            rows.map((r) => (
              <tr key={r.key} className="border-t">
                {r.cols.map((c, i) => (
                  <td key={i} className="p-3">
                    {c}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}
