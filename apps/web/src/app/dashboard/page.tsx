"use client"

import React from "react"
import { motion } from "framer-motion"
import { 
  Activity, 
  Zap,
  Smartphone,
  ShieldCheck,
  ArrowUpRight,
  Laptop
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

import { QuickSendPanel } from "@/components/dashboard/quick-send-panel"

export default function DashboardPage() {
  const stats = [
    { title: "Total Transmissions", value: "1,284", icon: Zap, trend: "+12%", color: "text-blue-400" },
    { title: "Active Nodes", value: "2", icon: Smartphone, trend: "Stable", color: "text-blue-500" },
    { title: "Network Latency", value: "2ms", icon: Activity, trend: "Excellent", color: "text-blue-300" },
    { title: "Security Health", value: "100%", icon: ShieldCheck, trend: "Perfect", color: "text-emerald-500" },
  ]

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Overview</h1>
          <p className="text-zinc-500">Welcome to your Auto Typer dashboard.</p>
        </div>
        <Badge variant="outline" className="h-8 border-zinc-800 bg-zinc-900/50">
          Session ID: 7c598860
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="bg-zinc-900/40 border-zinc-800 hover:border-zinc-700 transition-colors">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-xs font-medium text-zinc-500 uppercase tracking-wider">
                  {stat.title}
                </CardTitle>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-zinc-600 mt-1 flex items-center gap-1">
                  <ArrowUpRight className="h-3 w-3" />
                  {stat.trend} from last session
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <QuickSendPanel />
        </div>
        <div className="lg:col-span-1">
          <Card className="bg-zinc-900/40 border-zinc-800 h-full p-6 flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6">
              <Activity className="w-8 h-8 text-primary animate-pulse" />
            </div>
            <h3 className="text-xl font-bold mb-2">System Initializing</h3>
            <p className="text-muted-foreground text-sm max-w-[200px]">
              Real-time monitoring engine is coming soon in Phase 2.
            </p>
          </Card>
        </div>
      </div>
    </div>
  )
}
