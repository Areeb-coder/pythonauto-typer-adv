"use client"

import { Shield, Smartphone, Monitor, Lock, Trash2, CheckCircle2, AlertCircle, RefreshCw } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useStore } from "@/hooks/useStore"
import { motion } from "framer-motion"

export default function SecurityPage() {
  const { devices } = useStore()

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Security & Devices</h1>
        <p className="text-zinc-500">Manage paired devices and secure access tokens.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card className="bg-zinc-950 border-zinc-800">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-lg">Paired Devices</CardTitle>
                <CardDescription>Devices currently authorized to control this system.</CardDescription>
              </div>
              <Button variant="outline" size="sm" className="gap-2">
                <RefreshCw className="w-3 h-3" />
                Refresh
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {devices.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 border-2 border-dashed border-zinc-900 rounded-xl bg-zinc-900/20">
                  <Smartphone className="w-10 h-10 text-zinc-700 mb-2" />
                  <p className="text-zinc-500 text-sm font-medium">No devices paired yet</p>
                  <p className="text-zinc-700 text-xs">Pair your mobile device to get started</p>
                </div>
              ) : (
                devices.map((device) => (
                  <div key={device.id} className="flex items-center justify-between p-4 bg-zinc-900/50 rounded-xl border border-zinc-800 group hover:border-zinc-700 transition-all">
                    <div className="flex items-center gap-4">
                      <div className="p-2.5 bg-zinc-800 rounded-lg">
                        {device.type === "mobile" ? <Smartphone className="w-5 h-5 text-blue-400" /> : <Monitor className="w-5 h-5 text-blue-400" />}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-bold text-sm">{device.name}</p>
                          <Badge className={device.status === "online" ? "bg-emerald-500/10 text-emerald-500 border-none px-2 h-5 text-[10px] font-black uppercase" : "bg-zinc-800 text-zinc-500"}>
                            {device.status}
                          </Badge>
                        </div>
                        <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-tight">Active since {new Date(device.lastSeen).toLocaleTimeString()}</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="icon" className="text-zinc-600 hover:text-red-500 hover:bg-red-500/10 rounded-full transition-all">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))
              )}
            </CardContent>
          </Card>

          <Card className="bg-zinc-950 border-zinc-800 border-l-4 border-l-blue-600 shadow-2xl">
            <CardContent className="p-6 flex items-start gap-4">
              <div className="p-3 bg-blue-500/10 rounded-2xl border border-blue-500/20">
                <Lock className="w-6 h-6 text-blue-500" />
              </div>
              <div className="space-y-1">
                <h4 className="font-black uppercase tracking-widest text-sm">Encrypted End-to-End</h4>
                <p className="text-sm text-zinc-500 font-medium leading-relaxed">
                  All typing commands are transmitted via a secure WebSocket tunnel and verified using your unique hardware pairing token.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="bg-zinc-950 border-zinc-800 overflow-hidden shadow-2xl">
            <CardHeader className="bg-zinc-900/50 border-b border-zinc-800 pb-4">
              <CardTitle className="text-xs font-black uppercase tracking-[0.2em] flex items-center gap-2">
                <Shield className="w-4 h-4 text-blue-500" />
                System Integrity
              </CardTitle>
            </CardHeader>
            <CardContent className="p-5 space-y-4">
              {[
                { label: "Firewall Node", status: "ACTIVE", ok: true },
                { label: "Token Sync", status: "VERIFIED", ok: true },
                { label: "IPC Tunnel", status: "STABLE", ok: true },
                { label: "Encryption", status: "AES-256", ok: true },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase tracking-widest text-zinc-600">{item.label}</span>
                  <div className="flex items-center gap-1.5">
                    <span className={item.ok ? "text-[10px] font-black text-emerald-500" : "text-[10px] font-black text-yellow-500"}>
                      {item.status}
                    </span>
                    {item.ok ? <CheckCircle2 className="w-3 h-3 text-emerald-500" /> : <AlertCircle className="w-3 h-3 text-yellow-500" />}
                  </div>
                </div>
              ))}
              <div className="pt-4">
                <Button className="w-full text-[10px] font-black uppercase tracking-widest h-10 rounded-xl bg-blue-600/10 text-blue-400 border border-blue-500/20 hover:bg-blue-600/20" variant="outline">
                  Integrity Audit
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
