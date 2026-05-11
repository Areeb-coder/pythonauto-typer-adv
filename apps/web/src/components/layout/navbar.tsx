"use client"

import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { usePathname } from "next/navigation"
import { useStore } from "@/hooks/useStore"
import { Settings, Layout, Smartphone, Home } from "lucide-react"

export function Navbar() {
  const pathname = usePathname()
  const { connected } = useStore()

  const navItems = [
    { name: "Home", href: "/", icon: Home },
    { name: "Dashboard", href: "/dashboard", icon: Layout },
    { name: "Controller", href: "/controller", icon: Smartphone },
    { name: "Settings", href: "/settings", icon: Settings },
  ]

  return (
    <motion.header 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-background/50 backdrop-blur-md"
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight">
            <span className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground">
              A
            </span>
            <span>AutoTyper</span>
          </Link>
          
          <nav className="hidden lg:flex items-center gap-1 text-sm font-medium text-muted-foreground">
            {navItems.map((item) => (
              <Link 
                key={item.href} 
                href={item.href}
                className={`flex items-center gap-2 px-4 py-2 rounded-full transition-colors ${
                  pathname === item.href 
                    ? "bg-white/5 text-foreground" 
                    : "hover:text-foreground hover:bg-white/5"
                }`}
              >
                <item.icon className="w-4 h-4" />
                {item.name}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <Badge variant={connected ? "default" : "destructive"} className="hidden sm:flex gap-1.5 items-center">
            <span className={`w-1.5 h-1.5 rounded-full ${connected ? 'bg-emerald-500 animate-pulse' : 'bg-red-500'}`} />
            {connected ? "System Live" : "Offline"}
          </Badge>
          <Link href="/controller">
            <Button variant="default" size="sm">Launch Controller</Button>
          </Link>
        </div>
      </div>
    </motion.header>
  )
}
