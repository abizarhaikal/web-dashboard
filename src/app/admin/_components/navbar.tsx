"use client";

import { SIDEBAR_ITEMS } from "@/constants/sidebar.constants";
import { Button, Drawer, ListBox } from "@heroui/react";
import Image from "next/image";
import { CiMenuBurger } from "react-icons/ci";
import { usePathname } from "next/navigation";
import { logoutAdmin } from "@/actions/auth";
import { cn } from "@/lib/utils";
import { IoLogOutOutline } from "react-icons/io5";

export default function Navbar() {
  const pathname = usePathname();
  return (
    <nav className="w-full h-[70px] border-b border-gray-200">
      <div className="flex flex-row justify-center items-center py-4 px-4">
        <div className="flex flex-col">
          <Drawer>
            <Button isIconOnly variant="ghost">
              <CiMenuBurger />
            </Button>
            <Drawer.Backdrop variant="blur">
              <Drawer.Content placement="left">
                <Drawer.Dialog>
                  <Drawer.Header>
                    <Drawer.Heading>
                      <Image
                        src="/assets/images/logo-bulog-full.png"
                        alt="Logo Bulog"
                        width={100}
                        height={100}
                        className="mx-auto"
                      />
                    </Drawer.Heading>
                  </Drawer.Header>
                  <Drawer.Body>
                    <ListBox>
                      {SIDEBAR_ITEMS.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                          <ListBox.Item
                            key={item.key}
                            href={item.href}
                            textValue={item.textValue}
                            className={cn(
                              "rounded-lg ",
                              isActive &&
                                "bg-linear-to-r from-[#2979CF] to-[#1B4F88] text-white",
                            )}
                          >
                            <div className="text-lg flex items-center flex-row gap-2">
                              {item.icon}
                              {item.textValue}
                            </div>
                          </ListBox.Item>
                        );
                      })}

                      <ListBox.Item
                        key="logout"
                        textValue="Logout"
                        className="py-3 rounded-lg text-danger"
                        variant="danger"
                        onPress={() => {
                          logoutAdmin();
                        }}
                      >
                        <div className="text-lg flex items-center flex-row gap-2">
                          <IoLogOutOutline />
                          Logout
                        </div>
                      </ListBox.Item>
                    </ListBox>
                  </Drawer.Body>
                </Drawer.Dialog>
              </Drawer.Content>
            </Drawer.Backdrop>
          </Drawer>
        </div>
        <Image
          src="/assets/images/logo-bulog-full.png"
          alt="Logo Bulog"
          width={100}
          height={100}
          className="mx-auto"
        />
      </div>
    </nav>
  );
}
