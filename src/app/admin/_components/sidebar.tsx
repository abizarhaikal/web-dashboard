"use client";

import { logoutAdmin } from "@/actions/auth";
import { SIDEBAR_ITEMS } from "@/constants/sidebar.constants";
import { cn } from "@/lib/utils";
import { Button, ListBox } from "@heroui/react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { IoLogOutOutline } from "react-icons/io5";
import { TbLayoutSidebarLeftExpand } from "react-icons/tb";

export default function Sidebar() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        "h-full flex flex-col relative border-r border-gray-200 transition-all duration-300",
        isSidebarOpen ? "w-64" : "w-20",
      )}
    >
      <div className="flex flex-row justify-center items-center py-10 h-[150px]">
        {isSidebarOpen ? (
          <Image
            src="/assets/images/logo-bulog-full.png"
            alt="Logo Bulog"
            width={150}
            height={150}
            className="mx-auto transition-opacity duration-300"
          />
        ) : (
          <Image
            src="/assets/images/logo-bulog.png"
            alt="Logo Bulog"
            width={50}
            height={50}
            className="mx-auto transition-opacity duration-300"
          />
        )}
      </div>

      <div className="absolute top-13 -right-5 z-10">
        <Button
          isIconOnly
          variant="outline"
          className="text-muted bg-white/20 rounded-full shadow-sm"
          size="md"
          onPress={() => setIsSidebarOpen((prev) => !prev)}
        >
          <TbLayoutSidebarLeftExpand
            className={cn(
              "w-5 h-5 text-gray-600 transition-transform duration-300 ",
              isSidebarOpen && "-rotate-180",
            )}
          />
        </Button>
      </div>

      <div className="flex flex-col gap-2 px-4">
        <ListBox>
          {SIDEBAR_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <ListBox.Item
                key={item.key}
                href={item.href}
                textValue={item.textValue}
                className={cn(
                  "py-3 rounded-lg",
                  isActive &&
                    "bg-linear-to-r from-[#2979CF] to-[#1B4F88] text-white",
                )}
              >
                <div className="flex items-center gap-3">
                  <div className="shrink-0 text-xl">{item.icon}</div>

                  {isSidebarOpen && (
                    <span className="whitespace-nowrap transition-opacity duration-300">
                      {item.textValue}
                    </span>
                  )}
                </div>
              </ListBox.Item>
            );
          })}
        </ListBox>
        <div className="mt-1 px-1">
          <form action={logoutAdmin}>
            <Button
              type="submit"
              variant="outline"
              size="lg"
              className="w-full rounded-md py-5 text-start text-red-500 border-red-500 justify-start"
            >
              <div className="shrink-0 text-xl pl-1 text-start ">
                <IoLogOutOutline />
              </div>
              {isSidebarOpen && (
                <span className="whitespace-nowrap">Logout</span>
              )}
            </Button>
          </form>
        </div>
      </div>
    </aside>
  );
}
