"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { motion } from "framer-motion"
import { Smartphone, Laptop, Zap, Activity } from "lucide-react"

export function LivePanel() {
  return (
    <Card className="border-border/40 bg-zinc-950/50 backdrop-blur-xl overflow-hidden">
      <CardHeader className="border-b border-border/10 pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
            <Activity className="w-4 h-4 text-primary" />
            Live Engine Status
          </CardTitle>
          <div className="flex gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <div className="w-2 h-2 rounded-full bg-blue-500" />
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-center">
          {/* Phone Section */}
          <div className="flex flex-col items-center gap-4">
            <div className="w-16 h-28 rounded-2xl border-2 border-border/20 bg-zinc-900 flex items-center justify-center relative">
              <Smartphone className="w-8 h-8 text-muted-foreground/50" />
              <div className="absolute top-2 left-1/2 -translate-x-1/2 w-8 h-1 bg-zinc-800 rounded-full" />
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-2 bg-primary/5 rounded-lg border border-primary/20" 
              />
            </div>
            <div className="text-center">
              <p className="text-sm font-bold">Controller</p>
              <p className="text-xs text-muted-foreground">iPhone 15 Pro</p>
            </div>
          </div>

          {/* Connection Visual */}
          <div className="relative h-24 flex items-center justify-center">
            <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
              <motion.div
                animate={{ x: [-100, 100] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                className="w-16 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent"
              />
            </div>
            <div className="w-full h-[1px] bg-zinc-800" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="p-2 rounded-full bg-background border border-border/40">
                <Zap className="w-4 h-4 text-primary" />
              </div>
            </div>
          </div>

          {/* Laptop Section */}
          <div className="flex flex-col items-center gap-4">
            <div className="w-32 h-20 rounded-xl border-2 border-border/20 bg-zinc-900 flex items-center justify-center relative">
              <Laptop className="w-10 h-10 text-muted-foreground/50" />
              <div className="absolute bottom-0 w-full h-2 bg-zinc-800 rounded-b-lg" />
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                className="absolute inset-2 bg-blue-500/5 rounded border border-blue-500/20" 
              />
            </div>
            <div className="text-center">
              <p className="text-sm font-bold">Receiver</p>
              <p className="text-xs text-muted-foreground">MacBook M3 Pro</p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border/10">
          <div className="flex justify-between items-center text-xs text-muted-foreground">
            <div className="flex gap-4">
              <span className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-green-500" /> Socket.IO Active</span>
              <span className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-blue-500" /> Python Ready</span>
            </div>
            <span>Latency: 12ms</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
