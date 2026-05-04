import * as React from "react";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

type DashboardStat = {
  title: string;
  value: string;
  description: string;
  icon: string;
};

export default function GymDashboard(): React.JSX.Element {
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
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              Gym Management Dashboard
            </h1>
            <p className="mt-1 text-slate-600">
              Tổng quan hệ thống quản lý phòng gym
            </p>
          </div>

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
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {stats.map((stat: DashboardStat, index: number) => (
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

        {/* Bottom Section */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2 rounded-2xl shadow-sm">
            <CardHeader>
              <CardTitle>Hiệu suất kinh doanh</CardTitle>
              <CardDescription>
                Theo dõi doanh thu và tăng trưởng hội viên
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex h-64 items-center justify-center rounded-2xl border-2 border-dashed text-slate-400">
                Biểu đồ doanh thu / hội viên
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-sm">
            <CardHeader>
              <CardTitle>Cảnh báo nhanh</CardTitle>
              <CardDescription>
                Các thông báo quan trọng hôm nay
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 text-sm">
                <div className="rounded-xl bg-yellow-50 p-3 text-yellow-700">
                  76 hội viên sắp hết hạn gói tập
                </div>
                <div className="rounded-xl bg-red-50 p-3 text-red-700">
                  5 khoản thanh toán chưa hoàn tất
                </div>
                <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
                  12 lịch PT hôm nay
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
