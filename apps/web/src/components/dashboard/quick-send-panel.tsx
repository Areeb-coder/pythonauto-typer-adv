"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Zap, Send, Keyboard, History } from "lucide-react"
import { useSocket } from "@/hooks/useSocket"
import { useStore } from "@/hooks/useStore"
import { motion, AnimatePresence } from "framer-motion"

export function QuickSendPanel() {
  const [text, setText] = useState("")
  const { socket } = useSocket()
  const { connected, addLog } = useStore()
  const [isTyping, setIsTyping] = useState(false)

  const handleSend = () => {
    if (!text.trim() || !socket) return
    setIsTyping(true)
    
    addLog({
      level: "info",
      message: `Initiating quick transmit: "${text.substring(0, 30)}${text.length > 30 ? "..." : ""}"`,
      source: "QuickSend"
    })

    socket.emit("type-text", { text, interval: 0.01 })
    
    // Simulate completion
    setTimeout(() => {
      setIsTyping(false)
      addLog({
        level: "success",
        message: "Quick transmit completed successfully",
        source: "Engine"
      })
    }, 1000)
    setText("")
  }

  return (
    <Card className="bg-zinc-900/50 border-zinc-800/50 backdrop-blur-xl shadow-2xl">
      <CardHeader>
        <div className="flex items-center gap-2 mb-1">
          <Zap className="w-4 h-4 text-blue-500" />
          <CardTitle className="text-sm font-black uppercase tracking-[0.2em] text-zinc-400">Quick Transmit</CardTitle>
        </div>
        <CardDescription className="text-xs font-bold text-zinc-500">Instant typing bridge for small snippets.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Textarea 
          placeholder="Paste text here to type on your laptop..."
          className="min-h-[140px] bg-zinc-950 border-zinc-800 focus:ring-blue-500/20 focus:border-blue-500/50 rounded-2xl transition-all"
          value={text}
          onChange={(e) => setText(e.target.value)}
          disabled={!connected}
        />
        <div className="flex justify-between items-center">
          <div className="flex gap-2">
            <Button variant="ghost" size="sm" className="h-8 text-[9px] uppercase font-black tracking-widest text-zinc-500 hover:text-blue-400">
              <History className="w-3 h-3 mr-1" /> History
            </Button>
            <Button variant="ghost" size="sm" className="h-8 text-[9px] uppercase font-black tracking-widest text-zinc-500 hover:text-blue-400">
              <Keyboard className="w-3 h-3 mr-1" /> Layout: US
            </Button>
          </div>
          <Button 
            disabled={!connected || !text.trim() || isTyping}
            onClick={handleSend}
            className="rounded-xl px-8 gap-3 bg-blue-600 hover:bg-blue-500 shadow-xl shadow-blue-900/40 text-[10px] font-black uppercase tracking-widest transition-all"
          >
            {isTyping ? "Typing..." : "Transmit"}
            <Send className="w-3 h-3" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
