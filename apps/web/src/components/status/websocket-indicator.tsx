"use client"

import { Badge } from "@/components/ui/badge"
import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useStore } from "@/hooks/useStore"

export function WebsocketIndicator() {
  const { connected } = useStore()
  const [mounted, setMounted] = useState(false)
  
  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const status = connected ? "connected" : "disconnected"

  return (
    <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 backdrop-blur-sm">
      <div className="flex items-center gap-2">
        <div className={`w-2 h-2 rounded-full ${status === 'connected' ? 'bg-emerald-500' : 'bg-amber-500'} animate-pulse`} />
        <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          {status}
        </span>
      </div>
      
      <div className="w-[1px] h-3 bg-white/10" />
      
      <div className="text-xs font-mono text-emerald-500/80">
        Live
      </div>
    </div>
  )
}
