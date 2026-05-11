"use client"

import { useStore } from "@/hooks/useStore"
import { Terminal, Trash2, Download, Search } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useState } from "react"
import { cn } from "@/lib/utils"

export default function ConsolePage() {
  const { logs, clearLogs } = useStore()
  const [filter, setFilter] = useState("")

  const filteredLogs = logs.filter(log => 
    log.message.toLowerCase().includes(filter.toLowerCase()) ||
    log.source.toLowerCase().includes(filter.toLowerCase())
  )

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">System Console</h1>
          <p className="text-zinc-500">Real-time telemetry and engine activity logs.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => {
            const blob = new Blob([JSON.stringify(logs, null, 2)], { type: "application/json" })
            const url = URL.createObjectURL(blob)
            const a = document.createElement("a")
            a.href = url
            a.download = `autotyper-logs-${new Date().toISOString()}.json`
            a.click()
          }}>
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button variant="outline" size="sm" onClick={clearLogs} className="text-red-400 hover:text-red-300">
            <Trash2 className="w-4 h-4 mr-2" />
            Clear Logs
          </Button>
        </div>
      </div>

      <Card className="bg-black border-zinc-800 overflow-hidden">
        <div className="p-4 border-b border-zinc-800 flex items-center gap-4">
          <div className="flex items-center gap-2 text-[10px] font-black font-mono text-zinc-600 uppercase tracking-[0.2em]">
            <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)] animate-pulse" />
            Live_Telemetry
          </div>
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-600" />
            <Input 
              placeholder="Search transmission logs..." 
              className="pl-9 bg-zinc-900/50 border-zinc-800 h-9 text-[11px] font-mono rounded-xl focus:ring-blue-500/20"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            />
          </div>
        </div>
        
        <ScrollArea className="h-[650px] font-mono text-[13px]">
          <div className="p-5 space-y-1.5">
            {filteredLogs.length === 0 ? (
              <div className="text-center py-32 text-zinc-800 font-black uppercase tracking-widest text-xs">
                No telemetry streams found
              </div>
            ) : (
              filteredLogs.map((log) => (
                <div key={log.id} className="flex gap-4 group hover:bg-zinc-900/40 p-1 rounded transition-colors">
                  <span className="text-zinc-700 shrink-0 select-none font-bold">
                    [{new Date(log.timestamp).toLocaleTimeString([], { hour12: false })}]
                  </span>
                  <span className={cn(
                    "font-black shrink-0 uppercase text-[9px] w-14 tracking-widest pt-0.5",
                    log.level === "info" && "text-blue-500",
                    log.level === "warn" && "text-yellow-500",
                    log.level === "error" && "text-red-500",
                    log.level === "success" && "text-emerald-500"
                  )}>
                    {log.level}
                  </span>
                  <span className="text-zinc-600 shrink-0 select-none font-black uppercase text-[9px] w-20 truncate pt-0.5">
                    {log.source}
                  </span>
                  <span className="text-zinc-400 break-all font-medium">{log.message}</span>
                </div>
              ))
            )}
          </div>
        </ScrollArea>
      </Card>
    </div>
  )
}
