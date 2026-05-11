"use client"

import { useStore } from "@/hooks/useStore"
import { Zap, Plus, Search, MoreVertical, Play, Trash2, Edit2, Copy } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"
import { motion } from "framer-motion"
import { socket } from "@/lib/socket"

export default function MacrosPage() {
  const { macros, removeMacro } = useStore()
  const [search, setSearch] = useState("")

  const filteredMacros = macros.filter(m => 
    m.name.toLowerCase().includes(search.toLowerCase()) ||
    m.category.toLowerCase().includes(search.toLowerCase())
  )

  const runMacro = (content: string) => {
    socket.emit("type-text", { text: content })
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Macro Library</h1>
          <p className="text-zinc-500">Manage and trigger your automated typing presets.</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
          <Plus className="w-4 h-4 mr-2" />
          Create Macro
        </Button>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
        <Input 
          placeholder="Search macros..." 
          className="pl-9 bg-zinc-900 border-zinc-800"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredMacros.map((macro, idx) => (
          <motion.div
            key={macro.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
          >
            <Card className="bg-zinc-950 border-zinc-800 group hover:border-zinc-700 transition-all overflow-hidden">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <div className="p-1.5 rounded-md bg-zinc-900 group-hover:bg-primary/10 transition-colors">
                    <Zap className="w-4 h-4 group-hover:text-primary transition-colors" />
                  </div>
                  {macro.name}
                </CardTitle>
                <Badge variant="outline" className="bg-zinc-900 border-zinc-800 text-[10px] uppercase tracking-wider">
                  {macro.category}
                </Badge>
              </CardHeader>
              <CardContent>
                <div className="mt-2 text-xs font-mono text-zinc-500 line-clamp-2 min-h-[2.5rem] bg-zinc-900/50 p-2 rounded">
                  {macro.content}
                </div>
                <div className="flex items-center justify-between mt-4">
                  <div className="flex gap-1">
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-zinc-500 hover:text-white" title="Edit">
                      <Edit2 className="w-3.5 h-3.5" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-zinc-500 hover:text-white" title="Copy">
                      <Copy className="w-3.5 h-3.5" />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-8 w-8 text-red-500/50 hover:text-red-500 hover:bg-red-500/10" 
                      onClick={() => removeMacro(macro.id)}
                      title="Delete"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                  <Button 
                    size="sm" 
                    className="h-8 px-3 text-xs font-bold uppercase tracking-tight gap-1.5"
                    onClick={() => runMacro(macro.content)}
                  >
                    <Play className="w-3 h-3 fill-current" />
                    Execute
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
