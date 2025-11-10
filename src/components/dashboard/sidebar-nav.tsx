"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarContent,
} from "@/components/ui/sidebar";
import { HotelIcon } from "@/components/icons/hotel-icon";
import { LayoutDashboard, BedDouble, CalendarCheck } from "lucide-react";
import { useTranslation } from "@/hooks/use-translation";

export function SidebarNav() {
  const pathname = usePathname();
  const { t } = useTranslation();

  const navItems = [
    { href: "/dashboard", label: t("sidebar.dashboard"), icon: LayoutDashboard },
    { href: "/dashboard/rooms", label: t("sidebar.rooms"), icon: BedDouble },
    { href: "/dashboard/reservations", label: t("sidebar.reservations"), icon: CalendarCheck },
  ];

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2">
            <div className="bg-sidebar-primary text-sidebar-primary-foreground p-2 rounded-lg">
                <HotelIcon className="w-6 h-6" />
            </div>
          <span className="text-lg font-semibold text-sidebar-foreground">
            Mehmonxona
          </span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href} legacyBehavior passHref>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === item.href}
                  tooltip={item.label}
                >
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
    </>
  );
}
