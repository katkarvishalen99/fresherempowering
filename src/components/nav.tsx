"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, Code2, MessageSquare, FileText, ClipboardCheck, Lightbulb } from "lucide-react"
import { SidebarMenu, SidebarMenuItem, SidebarMenuButton } from "@/components/ui/sidebar"
import { cn } from "@/lib/utils"

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/coding", label: "Coding", icon: Code2 },
  { href: "/interview", label: "Interview Qs", icon: MessageSquare },
  { href: "/interview-tips", label: "Interview Tips", icon: Lightbulb },
  { href: "/resume", label: "Resume Builder", icon: FileText },
  { href: "/mock-test", label: "Mock Tests", icon: ClipboardCheck },
]

export function Nav() {
  const pathname = usePathname()

  return (
    <SidebarMenu>
      {navItems.map((item) => (
        <SidebarMenuItem key={item.href}>
          <Link href={item.href} passHref legacyBehavior>
            <SidebarMenuButton
              isActive={pathname === item.href}
              className="w-full justify-start"
            >
              <item.icon className="h-5 w-5 mr-3" />
              <span>{item.label}</span>
            </SidebarMenuButton>
          </Link>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  )
}
