"use client"

import * as React from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { Plus, Dumbbell, Pencil, Eye } from "lucide-react"

type Trainer = {
  trainerID: number
  fullName: string
  phone: string
  email: string
  specialty: string
  createdDate: string
  updatedDate: string
}

const specialtyOptions: string[] = [
  "Gym",
  "Yoga",
  "Cardio",
  "Zumba",
  "Bodybuilding",
]

const initialTrainers: Trainer[] = [
  {
    trainerID: 1,
    fullName: "Nguyễn Minh HLV",
    phone: "0901112233",
    email: "trainer1@gym.com",
    specialty: "Gym",
    createdDate: "2026-01-10",
    updatedDate: "2026-05-01",
  },
  {
    trainerID: 2,
    fullName: "Trần Quốc Coach",
    phone: "0911222333",
    email: "trainer2@gym.com",
    specialty: "Yoga",
    createdDate: "2026-02-15",
    updatedDate: "2026-05-01",
  },
]

const ITEMS_PER_PAGE = 5

export default function TrainerManagementPage(): React.JSX.Element {
  const [trainers, setTrainers] = React.useState<Trainer[]>(initialTrainers)
  const [currentPage, setCurrentPage] = React.useState<number>(1)
  const [open, setOpen] = React.useState<boolean>(false)

  const [newTrainer, setNewTrainer] = React.useState<
    Omit<Trainer, "trainerID" | "createdDate" | "updatedDate">
  >({
    fullName: "",
    phone: "",
    email: "",
    specialty: "",
  })

  const totalPages = Math.ceil(trainers.length / ITEMS_PER_PAGE)

  const paginatedTrainers = trainers.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  )

  const handleSpecialtyChange = (value: string): void => {
    setNewTrainer((prev) => ({
      ...prev,
      specialty: value,
    }))
  }

  const handleAddTrainer = (): void => {
    if (
      !newTrainer.fullName ||
      !newTrainer.phone ||
      !newTrainer.email ||
      !newTrainer.specialty
    ) {
      return
    }

    const today = new Date().toISOString().split("T")[0]

    const trainer: Trainer = {
      trainerID: trainers.length + 1,
      ...newTrainer,
      createdDate: today,
      updatedDate: today,
    }

    setTrainers((prev) => [...prev, trainer])

    setNewTrainer({
      fullName: "",
      phone: "",
      email: "",
      specialty: "",
    })

    setOpen(false)
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto max-w-7xl space-y-6">
        <Card className="rounded-2xl shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="flex items-center gap-3">
              <Dumbbell className="h-7 w-7 text-primary" />
              <CardTitle className="text-2xl font-bold">
                Quản lý huấn luyện viên
              </CardTitle>
            </div>

            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild>
                <Button className="rounded-2xl">
                  <Plus className="mr-2 h-4 w-4" />
                  Thêm HLV
                </Button>
              </DialogTrigger>

              <DialogContent className="sm:max-w-lg rounded-2xl">
                <DialogHeader>
                  <DialogTitle>Thêm huấn luyện viên mới</DialogTitle>
                </DialogHeader>

                <div className="grid gap-4 py-4">
                  <div className="space-y-2">
                    <Label>Họ và tên</Label>
                    <Input
                      value={newTrainer.fullName}
                      onChange={(e) =>
                        setNewTrainer({
                          ...newTrainer,
                          fullName: e.target.value,
                        })
                      }
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Số điện thoại</Label>
                    <Input
                      value={newTrainer.phone}
                      onChange={(e) =>
                        setNewTrainer({
                          ...newTrainer,
                          phone: e.target.value,
                        })
                      }
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Email</Label>
                    <Input
                      type="email"
                      value={newTrainer.email}
                      onChange={(e) =>
                        setNewTrainer({
                          ...newTrainer,
                          email: e.target.value,
                        })
                      }
                    />
                  </div>

                  <div className="space-y-3">
                    <Label>Chuyên môn</Label>
                    <Select
                      value={newTrainer.specialty}
                      onValueChange={handleSpecialtyChange}
                    >
                      <SelectTrigger className="w-full rounded-xl">
                        <SelectValue placeholder="Chọn chuyên môn" />
                      </SelectTrigger>
                      <SelectContent>
                        {specialtyOptions.map((specialty) => (
                          <SelectItem key={specialty} value={specialty}>
                            {specialty}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <Button
                    className="w-full rounded-2xl"
                    onClick={handleAddTrainer}
                  >
                    Lưu
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </CardHeader>

          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Họ và tên</TableHead>
                  <TableHead>Số điện thoại</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Chuyên môn</TableHead>
                  <TableHead>Ngày tạo</TableHead>
                  <TableHead>Ngày cập nhật</TableHead>
                  <TableHead className="text-center">Hành động</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {paginatedTrainers.map((trainer) => (
                  <TableRow key={trainer.trainerID}>
                    <TableCell>{trainer.trainerID}</TableCell>
                    <TableCell>{trainer.fullName}</TableCell>
                    <TableCell>{trainer.phone}</TableCell>
                    <TableCell>{trainer.email}</TableCell>
                    <TableCell>{trainer.specialty}</TableCell>
                    <TableCell>{trainer.createdDate}</TableCell>
                    <TableCell>{trainer.updatedDate}</TableCell>
                    <TableCell>
                      <div className="flex items-center justify-center gap-2">
                        <Button variant="outline" size="icon">
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button variant="secondary" size="icon">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            {totalPages > 1 && (
              <div className="mt-4 flex justify-end">
                <Pagination>
                  <PaginationContent>
                    <PaginationItem>
                      <PaginationPrevious
                        onClick={() =>
                          setCurrentPage((p) => Math.max(1, p - 1))
                        }
                      />
                    </PaginationItem>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                      (page) => (
                        <PaginationItem key={page}>
                          <PaginationLink
                            isActive={page === currentPage}
                            onClick={() => setCurrentPage(page)}
                          >
                            {page}
                          </PaginationLink>
                        </PaginationItem>
                      )
                    )}
                    <PaginationItem>
                      <PaginationNext
                        onClick={() =>
                          setCurrentPage((p) => Math.min(totalPages, p + 1))
                        }
                      />
                    </PaginationItem>
                  </PaginationContent>
                </Pagination>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
