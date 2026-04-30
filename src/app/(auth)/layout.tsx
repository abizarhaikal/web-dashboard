import { Toast } from "@heroui/react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className="flex min-h-screen items-center justify-center p-4 lg:p-0 bg-[url('/assets/images/bg-login.png')] bg-cover bg-center bg-no-repeat
    "
    >
      <Toast.Provider placement="top end" />
      {children}
    </div>
  );
}
