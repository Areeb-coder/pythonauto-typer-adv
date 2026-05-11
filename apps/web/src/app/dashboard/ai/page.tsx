"use client"

import { Brain, Sparkles, Send, Copy, Zap, History, Loader2 } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { socket } from "@/lib/socket"

const suggestions = [
  "Write a professional email response for a late project update.",
  "Create a Python script for a simple web scraper.",
  "Generate a creative product description for a smart keyboard.",
  "Draft a tweet announcing a new software release."
]

export default function AIPage() {
  const [prompt, setPrompt] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)
  const [result, setResult] = useState<string | null>(null)

  const handleGenerate = () => {
    if (!prompt) return
    setIsGenerating(true)
    // Simulate AI generation for now as per "Phase 2" placeholder model
    setTimeout(() => {
      setResult(`Based on your request "${prompt}":\n\nHere is a generated high-quality response that you can now transmit to your target window using the AutoTyper engine. This content is optimized for natural typing cadence.`)
      setIsGenerating(false)
    }, 1500)
  }

  const transmitResult = () => {
    if (result) {
      socket.emit("type-text", { text: result })
    }
  }

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-2">
          <Sparkles className="w-3 h-3" />
          Beta Feature
        </div>
        <h1 className="text-4xl font-bold tracking-tight">AI Content Assistant</h1>
        <p className="text-zinc-500 max-w-lg mx-auto">
          Generate high-quality content and transmit it directly through the typing engine.
        </p>
      </div>

      <Card className="bg-zinc-950 border-zinc-800 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />
        <CardContent className="p-6 space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-400">Describe what you want to type...</label>
            <Textarea 
              placeholder="e.g. Write a friendly greeting for a customer support chat..." 
              className="min-h-[120px] bg-zinc-900 border-zinc-800 focus:ring-primary/20 resize-none"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            />
          </div>
          
          <div className="flex flex-wrap gap-2">
            {suggestions.map((s, idx) => (
              <button 
                key={idx}
                onClick={() => setPrompt(s)}
                className="text-[10px] bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 px-3 py-1.5 rounded-full border border-zinc-800 transition-all"
              >
                {s}
              </button>
            ))}
          </div>

          <div className="flex justify-end pt-2">
            <Button 
              className="px-8 font-bold gap-2" 
              onClick={handleGenerate}
              disabled={isGenerating || !prompt}
            >
              {isGenerating ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Brain className="w-4 h-4" />
              )}
              {isGenerating ? "Generating..." : "Generate Content"}
            </Button>
          </div>
        </CardContent>
      </Card>

      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="space-y-4"
          >
            <Card className="bg-zinc-900/50 border-primary/20">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-semibold flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-primary" />
                    Generated Output
                  </h3>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm" className="h-8 text-xs gap-1.5" onClick={() => navigator.clipboard.writeText(result)}>
                      <Copy className="w-3.5 h-3.5" />
                      Copy
                    </Button>
                  </div>
                </div>
                <div className="bg-black/50 rounded-lg p-4 font-mono text-sm text-zinc-300 leading-relaxed whitespace-pre-wrap border border-zinc-800/50">
                  {result}
                </div>
                <div className="flex justify-center mt-6">
                  <Button size="lg" className="gap-2 px-10 shadow-lg shadow-primary/20" onClick={transmitResult}>
                    <Zap className="w-4 h-4 fill-current" />
                    Transmit via Engine
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center gap-4 text-zinc-600 pt-8 border-t border-zinc-900">
        <div className="flex items-center gap-1.5">
          <History className="w-4 h-4" />
          <span className="text-xs uppercase tracking-widest font-bold">Recent Generations</span>
        </div>
        <div className="flex-1 h-px bg-zinc-900" />
      </div>
    </div>
  )
}
