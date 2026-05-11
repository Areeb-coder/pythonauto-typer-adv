"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { 
  LayoutDashboard, 
  Smartphone, 
  Terminal, 
  Zap, 
  BarChart3, 
  Settings, 
  Shield, 
  Brain,
  History,
  Activity
} from "lucide-react"

const menuItems = [
  { icon: LayoutDashboard, label: "Overview", href: "/dashboard" },
  { icon: Smartphone, label: "Devices", href: "/dashboard/devices" },
  { icon: Terminal, label: "Console", href: "/dashboard/console" },
  { icon: Zap, label: "Macros", href: "/dashboard/macros" },
  { icon: Brain, label: "AI Assistant", href: "/dashboard/ai" },
  { icon: Activity, label: "Analytics", href: "/dashboard/analytics" },
  { icon: History, label: "Sessions", href: "/dashboard/sessions" },
  { icon: Shield, label: "Security", href: "/dashboard/security" },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="flex flex-col w-64 bg-zinc-950 border-r border-zinc-800 h-screen sticky top-0 p-4">
      <div className="flex items-center gap-3 px-3 mb-8">
        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
          <Zap className="w-5 h-5 text-primary-foreground fill-current" />
        </div>
        <span className="font-bold text-lg tracking-tight">AutoTyper</span>
      </div>

      <nav className="flex-1 space-y-1">
        {menuItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
              pathname === item.href 
                ? "bg-zinc-900 text-white" 
                : "text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900/50"
            )}
          >
            <item.icon className="w-4 h-4" />
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="mt-auto pt-4 border-t border-zinc-900 space-y-1">
        <Link
          href="/settings"
          className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900/50 transition-colors"
        >
          <Settings className="w-4 h-4" />
          Settings
        </Link>
        <div className="flex items-center gap-3 px-3 py-4 mt-2 bg-zinc-900/30 rounded-xl border border-zinc-800/50">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500" />
          <div className="flex flex-col">
            <span className="text-xs font-semibold text-white">Admin User</span>
            <span className="text-[10px] text-zinc-500 uppercase tracking-tighter">Pro Plan</span>
          </div>
        </div>
      </div>
    </div>
  )
}
