import { Toast } from "@heroui/react";
import Sidebar from "./_components/sidebar";
import Navbar from "./_components/navbar";
import { cookies } from "next/headers";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="w-full flex flex-col lg:flex-row lg:h-screen lg:overflow-hidden">
      <div className="shadow-md lg:hidden">
        <Navbar />
      </div>
      <div className="shadow-md hidden lg:block">
        <Sidebar />
      </div>
      <div className="flex-1 overflow-y-auto flex flex-col min-w-0 p-4 lg:p-10">
        <Toast.Provider placement="top end" />
        {children}
      </div>
    </div>
  );
}
