"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { signIn } from "next-auth/react";
import { Estonia, Julee } from "next/font/google";
import { Eye, EyeClosed, Loader2 } from "lucide-react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

const estonia = Estonia({
  weight: "400",
  subsets: ["latin"],
});

const julee = Julee({
  weight: "400",
  subsets: ["latin"],
});

const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address."),

  password: z
    .string()
    .min(1, "Password is required."),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    mode: "onChange",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit: SubmitHandler<LoginFormValues> = async (data) => {
    setServerError("");

    try {
      const result = await signIn("credentials", {
        email: data.email.trim().toLowerCase(),
        password: data.password,
        redirect: false,
      });

      if (!result || result.error) {
        setServerError("Invalid email or password.");

        toast.error("Login failed", {
          description: "Invalid email or password.",
        });

        return;
      }

      toast.success("Login successful!", {
        description: "Welcome back to your memories.",
      });

      await router.push("/dashboard");
    } catch (error) {
      console.error("Login error:", error);

      setServerError("Something went wrong. Please try again.");

      toast.error("Something went wrong", {
        description: "Please try again.",
      });
    }
  };

  return (
    <main
      className="flex min-h-screen items-center justify-center px-5 py-12"
      style={{ backgroundColor: "#560319" }}
    >
      <div className="w-full max-w-sm">

        <div className="-translate-y-4 mb-5 text-center">
          <p className={`${estonia.className} text-center text-5xl font-normal`}>
            <span style={{ color: "#FFFFFF" }}>
              Welcome back to
            </span>
            <br />
            <span 
            className={`${estonia.className} text-center text-6xl font-normal`}
              style={{ color: "#F0CD75" }}>
              Digital Album
            </span>
          </p>
        </div>

        <div className="group relative transition-transform duration-300 ease-out hover:-translate-y-2">

          <img
            src="/stickers/digicam.png"
            alt=""
            aria-hidden="true"
            className="absolute -left-4 -top-5 z-20 w-38 -rotate-12 sm:-left-8"
          />

          <Card
            className="border border-[#914557] shadow-2xl transition-all duration-300"
            style={{
              backgroundColor: "#560319",
              //boxShadow: "0 20px 50px rgba(0, 0, 0, 0.30)",
            }}
          >
            <CardHeader className="px-6 pb-2 pt-4">

              <CardTitle
                className={`${estonia.className} text-center text-5xl font-normal`}
                style={{ color: "#FFF1E2" }}
              >
                Login
              </CardTitle>

              <CardDescription
                className={`${estonia.className} mt-0 text-center text-2xl`}
                style={{ color: "#F0CD75" }}
              >
                Log in to continue to build your albums.
              </CardDescription>

            </CardHeader>

            <CardContent className="px-6 pb-7">

              <form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-7"
                noValidate
              >

                <div className="mx-auto w-full max-w-70 space-y-2">

                  <Label
                    htmlFor="email"
                    className={`${julee.className} block text-left text-sm font-normal text-[#FFF1E2]`}
                  >
                    Email:
                  </Label>

                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    disabled={isSubmitting}
                    aria-invalid={!!errors.email}
                    {...register("email")}
                    className={`
                      ${julee.className}
                      h-10 w-full rounded-none
                      border-[#D9B5A6]
                      bg-[#FFFDFC]
                      text-[#560319]
                      shadow-none
                      placeholder:text-[#B9968D]
                      focus-visible:ring-[#F0CD75]
                      ${
                        errors.email
                       ? "border-[#FF4D6A] shadow-[0_0_0_1px_#FF4D6A,0_0_14px_3px_rgba(255,77,106,0.75)] focus-visible:ring-[#FF4D6A]"
                          : "border-[#D9B5A6] shadow-none"
                      }
                    `}
                  />

                  {errors.email && (
                    <p className={`${julee.className} text-left text-xs text-[#FFD0D5]`}>
                      {errors.email.message}
                    </p>
                  )}

                </div>

                <div className="mx-auto w-full max-w-70 space-y-2">

                  <Label
                    htmlFor="password"
                    className={`${julee.className} block text-left text-sm font-normal text-[#FFF1E2]`}
                  >
                    Password:
                  </Label>

                  <div className="relative w-full">

                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      autoComplete="current-password"
                      disabled={isSubmitting}
                      aria-invalid={!!errors.password}
                      {...register("password")}
                      className={`
                        ${julee.className}
                        h-10 w-full rounded-none
                        border-[#D9B5A6]
                        bg-[#FFFDFC]
                        text-[#560319]
                        pr-11
                        shadow-none
                        placeholder:text-[#B9968D]
                        focus-visible:ring-[#F0CD75]
                        ${
                          errors.password
                           ? "border-[#FF4D6A] shadow-[0_0_0_1px_#FF4D6A,0_0_14px_3px_rgba(255,77,106,0.75)] focus-visible:ring-[#FF4D6A]"
                            : "border-[#D9B5A6] shadow-none"
                        }
                      `}
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowPassword((current) => !current)
                      }
                      disabled={isSubmitting}
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B1C32] transition hover:text-[#D9A514] disabled:opacity-50"
                    >
                      {showPassword ? (
                        <Eye className="h-4 w-4" />
                      ) : (
                        <EyeClosed className="h-4 w-4" />
                      )}
                    </button>
                  </div>

                  {errors.password && (
                    <p className={`${julee.className} text-left text-xs text-[#FFD0D5]`}>
                      {errors.password.message}
                    </p>
                  )}
             </div>

                {serverError && (
                  <div className="mx-auto w-full max-w-70 rounded-lg border border-[#E8A8B5] bg-[#7D263E] px-4 py-3">
                    <p className={`${julee.className} text-sm text-[#FFF1E2]`}>
                      {serverError}
                    </p>
                  </div>
                )}

                <div className="flex justify-center">
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className={`
                      ${julee.className}
                      h-10 w-full max-w-70 rounded-none
                      border border-[#D9A514]
                      bg-transparent
                      text-sm font-normal
                      text-[#FFF1E2]
                      shadow-none
                      transition-all duration-300
                      hover:bg-[#D9A514]
                      hover:text-[#560319]
                    `}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Logging in...
                      </>
                    ) : (
                      "Log in"
                    )}
                  </Button>
                </div>
              </form>

              {/* Register */}
              <div className="mt-4 text-center">
                <p className={`${julee.className} text-[12px] text-[#E8C9B0]`}>
                  Don't have an account?{" "}
                  <Link
                    href="/register"
                    className="font-normal underline-offset-4 hover:underline"
                    style={{ color: "#F0CD75" }}
                  >
                    Create one
                  </Link>
                </p>
              </div>
            </CardContent>
          </Card>
        </div>       
        <p className={`${julee.className} mt-6 text-center text-xs text-[#E8C9B0]`}>
          Your memories, beautifully kept.
        </p>
      </div>
    </main>
  );
}
