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
import { Plus, Users } from "lucide-react"

type Member = {
  memberID: number
  fullName: string
  dateOfBirth: string
  gender: string
  phone: string
  address: string
}

const initialMembers: Member[] = [
  {
    memberID: 1,
    fullName: "Nguyễn Văn A",
    dateOfBirth: "1998-05-10",
    gender: "Nam",
    phone: "0901234567",
    address: "Quận 1, TP.HCM",
  },
  {
    memberID: 2,
    fullName: "Trần Thị B",
    dateOfBirth: "1995-08-22",
    gender: "Nữ",
    phone: "0912345678",
    address: "Thủ Đức, TP.HCM",
  },
  {
    memberID: 3,
    fullName: "Lê Văn C",
    dateOfBirth: "2000-03-15",
    gender: "Nam",
    phone: "0987654321",
    address: "Bình Thạnh, TP.HCM",
  },
]

const ITEMS_PER_PAGE = 5

export default function MemberManagementPage(): React.JSX.Element {
  const [members, setMembers] = React.useState<Member[]>(initialMembers)
  const [currentPage, setCurrentPage] = React.useState<number>(1)
  const [open, setOpen] = React.useState<boolean>(false)

  const [newMember, setNewMember] = React.useState<Omit<Member, "memberID">>({
    fullName: "",
    phone: "",
    dateOfBirth: "",
    gender: "",
    address: "",
  })

  const totalPages = Math.ceil(members.length / ITEMS_PER_PAGE)

  const paginatedMembers = members.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  )

  const handleAddMember = (): void => {
    if (
      !newMember.fullName ||
      !newMember.phone ||
      !newMember.dateOfBirth ||
      !newMember.gender ||
      !newMember.address
    ) {
      return
    }

    const member: Member = {
      memberID: members.length + 1,
      ...newMember,
    }

    setMembers((prev) => [...prev, member])

    setNewMember({
      fullName: "",
      phone: "",
      dateOfBirth: "",
      gender: "",
      address: "",
    })

    setOpen(false)
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto max-w-7xl space-y-6">
        <Card className="rounded-2xl shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="flex items-center gap-3">
              <Users className="h-7 w-7 text-primary" />
              <CardTitle className="text-2xl font-bold">
                Quản lý hội viên
              </CardTitle>
            </div>

            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild>
                <Button className="rounded-2xl">
                  <Plus className="mr-2 h-4 w-4" />
                  Thêm hội viên
                </Button>
              </DialogTrigger>

              <DialogContent className="sm:max-w-lg rounded-2xl">
                <DialogHeader>
                  <DialogTitle>Thêm hội viên mới</DialogTitle>
                </DialogHeader>

                <div className="grid gap-4 py-4">
                  <div className="space-y-2">
                    <Label>Họ và tên</Label>
                    <Input
                      value={newMember.fullName}
                      onChange={(e) =>
                        setNewMember({
                          ...newMember,
                          fullName: e.target.value,
                        })
                      }
                      placeholder="Nhập họ tên"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Số điện thoại</Label>
                    <Input
                      value={newMember.phone}
                      onChange={(e) =>
                        setNewMember({
                          ...newMember,
                          phone: e.target.value,
                        })
                      }
                      placeholder="Nhập số điện thoại"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Ngày sinh</Label>
                    <Input
                      type="date"
                      value={newMember.dateOfBirth}
                      onChange={(e) =>
                        setNewMember({
                          ...newMember,
                          dateOfBirth: e.target.value,
                        })
                      }
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Giới tính</Label>
                    <Select
                      onValueChange={(value) =>
                        setNewMember({
                          ...newMember,
                          gender: value,
                        })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Chọn giới tính" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Nam">Nam</SelectItem>
                        <SelectItem value="Nữ">Nữ</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Địa chỉ</Label>
                    <Input
                      value={newMember.address}
                      onChange={(e) =>
                        setNewMember({
                          ...newMember,
                          address: e.target.value,
                        })
                      }
                      placeholder="Nhập địa chỉ"
                    />
                  </div>

                  <Button onClick={handleAddMember} className="w-full">
                    Lưu hội viên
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
                  <TableHead>Ngày sinh</TableHead>
                  <TableHead>Giới tính</TableHead>
                  <TableHead>Địa chỉ</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {paginatedMembers.map((member) => (
                  <TableRow key={member.memberID}>
                    <TableCell>{member.memberID}</TableCell>
                    <TableCell>{member.fullName}</TableCell>
                    <TableCell>{member.phone}</TableCell>
                    <TableCell>{member.dateOfBirth}</TableCell>
                    <TableCell>{member.gender}</TableCell>
                    <TableCell>{member.address}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            <div className="mt-6 flex justify-center">
              <Pagination>
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious
                      onClick={() =>
                        setCurrentPage((prev) => Math.max(prev - 1, 1))
                      }
                    />
                  </PaginationItem>

                  {Array.from({ length: totalPages }, (_, i) => (
                    <PaginationItem key={i}>
                      <PaginationLink
                        isActive={currentPage === i + 1}
                        onClick={() => setCurrentPage(i + 1)}
                      >
                        {i + 1}
                      </PaginationLink>
                    </PaginationItem>
                  ))}

                  <PaginationItem>
                    <PaginationNext
                      onClick={() =>
                        setCurrentPage((prev) =>
                          Math.min(prev + 1, totalPages)
                        )
                      }
                    />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
