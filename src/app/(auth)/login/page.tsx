"use client";

import { loginAdmin } from "@/actions/auth";
import {
  Button,
  Card,
  Form,
  Input,
  Label,
  TextField,
  toast,
} from "@heroui/react";
import Image from "next/image";
import { useActionState, useEffect, startTransition, useState } from "react";
import { CiCircleCheck } from "react-icons/ci";
import { MdErrorOutline } from "react-icons/md";
import { useRouter } from "next/navigation";
import { FiEye, FiEyeOff } from "react-icons/fi";

export default function LoginPage() {
  const [state, formAction] = useActionState(loginAdmin, undefined);
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (state?.error) {
      toast("Error", {
        description: state.error,
        variant: "danger",
        indicator: <MdErrorOutline />,
      });
    }
  }, [state]);
  return (
    <Card
      className="w-full max-w-md min-h-96 py-10 bg-gray-400 rounded-md bg-clip-padding backdrop-filter backdrop-blur-md bg-opacity-10 shadow-2xl"
      style={{
        backgroundColor: "rgba(255, 255, 255, 0.2)",
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
      }}
    >
      <Card.Header>
        <Card.Title>
          <div className="w-full gap-4 mx-auto flex flex-row items-center justify-center">
            <div className="shrink-0">
              <Image
                src="/assets/images/logo-bulog.png"
                alt="Logo Bulog"
                width={64}
                height={64}
                className="mx-auto"
              />
            </div>
            <div className="flex flex-col gap-0.5">
              <h1 className="text-2xl font-bold tracking-tight">Admin Panel</h1>
              <p className="text-sm text-white/80">
                Sign in to manage dashboard
              </p>
            </div>
          </div>
        </Card.Title>
      </Card.Header>
      <Card.Content>
        <Form action={formAction}>
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <TextField
                isRequired
                name="username"
                className="w-full max-w-md"
                autoFocus
                type="text"
              >
                <Label>Username</Label>
                <Input placeholder="Enter your username" />
              </TextField>
            </div>
            <div className="flex flex-col gap-2">
              <TextField
                name="password"
                className="w-full max-w-md"
                type="password"
                isRequired
              >
                <Label>Password</Label>

                <div className="relative w-full">
                  <Input
                    placeholder="Enter your password"
                    fullWidth
                    type={showPassword ? "text" : "password"}
                  />
                  <Button
                    isIconOnly
                    variant="ghost"
                    className={
                      "absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-500/60 hover:text-gray-500"
                    }
                    onPress={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <FiEyeOff /> : <FiEye />}
                  </Button>
                </div>
              </TextField>
            </div>
            <Button
              type="submit"
              fullWidth
              size="lg"
              className="text-white px-4 py-2 rounded-lg bg-[#1B4F88]"
            >
              Login
            </Button>
          </div>
        </Form>
      </Card.Content>
    </Card>
  );
}
