"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { Eye, EyeOff, Loader2 } from "lucide-react"
import { useForm } from "@tanstack/react-form"
import { z } from "zod"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from "@/components/ui/field"
import { authenticate, setSession } from "@/lib/auth"
const loginSchema = z.object({
  username: z.string().min(1, "Tên đăng nhập là bắt buộc"),
  password: z.string().min(6, "Mật khẩu phải có ít nhất 6 ký tự"),
})

type LoginFormValues = z.infer<typeof loginSchema>

function getErrorMessage(error: unknown): string {
  if (error == null) return ""
  if (typeof error === "string") return error
  if (typeof error === "object" && "message" in error) {
    return String((error as { message: unknown }).message)
  }
  return String(error)
}

export default function LoginPage(): React.JSX.Element {
  const [showPassword, setShowPassword] = React.useState<boolean>(false)
  const [loginError, setLoginError] = React.useState<string>("")
  const router = useRouter()

  const form = useForm({
    defaultValues: {
      username: "",
      password: "",
    } as LoginFormValues,

    validators: {
      onSubmit: loginSchema,
    },

    onSubmit: async ({ value }) => {
      setLoginError("")
      await new Promise<void>((resolve) => setTimeout(resolve, 600))

      const user = authenticate(value.username, value.password)
      if (!user) {
        setLoginError("Tên đăng nhập hoặc mật khẩu không đúng")
        return
      }

      setSession(user)
      router.push("/")
    },
  })

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30 px-4">
      <div className="w-full max-w-md rounded-2xl border bg-background shadow-xl p-8">
        {/* Tiêu đề */}
        <div className="mb-8 space-y-2 text-center">
          <h1 className="text-3xl font-bold tracking-tight">
            Đăng nhập
          </h1>
          <p className="text-sm text-muted-foreground">
            Nhập tên đăng nhập và mật khẩu của bạn
          </p>
          <p className="text-xs text-muted-foreground">
            Demo: <code>admin/admin123</code>, <code>member1/123456</code>,{" "}
            <code>trainer1/123456</code>
          </p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault()
            e.stopPropagation()
            form.handleSubmit()
          }}
          className="space-y-6"
        >
          <FieldSet>
            <FieldGroup>
              {/* Tên đăng nhập */}
              <form.Field name="username">
                {(field) => (
                  <Field>
                    <FieldLabel>Tên đăng nhập</FieldLabel>

                    <FieldContent>
                      <Input
                        placeholder="Nhập tên đăng nhập"
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) =>
                          field.handleChange(e.target.value)
                        }
                      />

                      <FieldDescription>
                        Tài khoản của bạn
                      </FieldDescription>

                      {field.state.meta.errors.length > 0 && (
                        <FieldError>
                          {getErrorMessage(
                            field.state.meta.errors[0]
                          )}
                        </FieldError>
                      )}
                    </FieldContent>
                  </Field>
                )}
              </form.Field>

              {/* Mật khẩu */}
              <form.Field name="password">
                {(field) => (
                  <Field>
                    <FieldLabel>Mật khẩu</FieldLabel>

                    <FieldContent>
                      <div className="relative">
                        <Input
                          type={
                            showPassword
                              ? "text"
                              : "password"
                          }
                          placeholder="Nhập mật khẩu"
                          value={field.state.value}
                          onBlur={field.handleBlur}
                          onChange={(e) =>
                            field.handleChange(
                              e.target.value
                            )
                          }
                        />

                        <button
                          type="button"
                          onClick={() =>
                            setShowPassword(
                              (prev) => !prev
                            )
                          }
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                        >
                          {showPassword ? (
                            <EyeOff className="h-5 w-5" />
                          ) : (
                            <Eye className="h-5 w-5" />
                          )}
                        </button>
                      </div>

                      <FieldDescription>
                        Tối thiểu 6 ký tự
                      </FieldDescription>

                      {field.state.meta.errors.length > 0 && (
                        <FieldError>
                          {getErrorMessage(
                            field.state.meta.errors[0]
                          )}
                        </FieldError>
                      )}
                    </FieldContent>
                  </Field>
                )}
              </form.Field>
            </FieldGroup>
          </FieldSet>

          {/* Nút đăng nhập */}
          {loginError && (
            <p className="text-sm text-red-600 text-center">{loginError}</p>
          )}
          <form.Subscribe
            selector={(state) => state.isSubmitting}
          >
            {(isSubmitting) => (
              <Button
                type="submit"
                className="w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Đang đăng nhập...
                  </>
                ) : (
                  "Đăng nhập"
                )}
              </Button>
            )}
          </form.Subscribe>
        </form>
      </div>
    </div>
  )
}