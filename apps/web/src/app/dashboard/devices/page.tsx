"use client"

import React, { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { QRCodeSVG } from "qrcode.react"
import { 
  Smartphone, 
  Monitor, 
  Plus, 
  RefreshCw, 
  ShieldCheck,
  MoreVertical,
  Unlink,
  CheckCircle2
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useStore } from "@/hooks/useStore"
import { getNetworkInfo, generateQR, getDevices } from "@/lib/api"

export default function DevicesPage() {
  const { settings, systemStatus, authenticatedDevice, setAuthenticatedDevice, setDevices: setStoreDevices } = useStore()
  const [pairingData, setPairingData] = useState<{ token: string, expiresAt: string, url: string } | null>(null)
  const [devices, setLocalDevices] = useState<any[]>([])
  const [isGenerating, setIsGenerating] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    refreshDevices()
  }, [])

  const refreshDevices = async () => {
    setIsLoading(true)
    const result = await getDevices()
    if (result.success) {
      setLocalDevices(result.devices)
      setStoreDevices(result.devices)
    }
    setIsLoading(false)
  }

  const startPairing = async () => {
    try {
      setIsGenerating(true)
      
      // 1. Get Network IP
      const network = await getNetworkInfo()
      const host = network.success ? network.host : window.location.hostname
      
      // 2. Generate Token
      const protocol = window.location.protocol
      const backendUrl = `${protocol}//${host}:4000`
      const frontendUrl = `${protocol}//${host}:3000`
      
      const result = await generateQR(backendUrl, frontendUrl)
      if (result.success) {
        // Construct the pairing URL for the mobile device
        const pairingUrl = `${frontendUrl}/controller?token=${result.token}`
        setPairingData({ 
          token: result.token, 
          expiresAt: result.expiresAt,
          url: pairingUrl 
        })
      }
    } catch (err) {
      console.error("Failed to start pairing:", err)
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Connected Devices</h1>
          <p className="text-zinc-500">Manage your linked controllers and desktop engines.</p>
        </div>
        <Button onClick={startPairing} disabled={isGenerating} className="rounded-xl gap-2 h-11 px-6 bg-blue-600 hover:bg-blue-500 shadow-lg shadow-blue-900/20">
          <Plus className="w-4 h-4" />
          {isGenerating ? "Generating..." : "Pair New Device"}
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Pairing Card */}
        <div className="lg:col-span-1">
          <Card className="bg-zinc-900/40 border-zinc-800 p-6 flex flex-col items-center text-center space-y-6 backdrop-blur-sm">
            <div className="space-y-2">
              <h3 className="font-semibold text-lg">Pair Device</h3>
              <p className="text-sm text-zinc-500">Scan this QR code from your phone to link instantly.</p>
            </div>
            
            <div className="p-4 bg-white rounded-2xl shadow-2xl">
              {pairingData ? (
                <QRCodeSVG value={pairingData.url} size={200} />
              ) : (
                <div className="w-[200px] h-[200px] bg-zinc-100 flex items-center justify-center rounded-xl border-2 border-dashed border-zinc-300">
                  <Smartphone className="w-12 h-12 text-zinc-300" />
                </div>
              )}
            </div>

            {pairingData && (
              <div className="w-full space-y-2">
                <div className="p-3 bg-zinc-800 rounded-lg font-mono text-blue-400 font-bold tracking-widest text-lg">
                  {pairingData.token}
                </div>
                <p className="text-[10px] text-zinc-500 uppercase tracking-wider">
                  Expires at: {new Date(pairingData.expiresAt).toLocaleTimeString()}
                </p>
              </div>
            )}

            {!pairingData && (
              <Button onClick={startPairing} disabled={isGenerating} variant="outline" className="w-full h-12 border-zinc-800 rounded-xl hover:bg-zinc-800/50">
                {isGenerating ? "Connecting..." : "Generate QR Code"}
              </Button>
            )}
          </Card>
        </div>

        {/* Device List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between px-2">
            <h3 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider">
              Linked Devices ({devices.length})
            </h3>
            <button onClick={refreshDevices} className="text-zinc-500 hover:text-white transition-colors">
              <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            </button>
          </div>
          
          <div className="space-y-3">
            {isLoading && devices.length === 0 ? (
              <div className="py-12 text-center text-zinc-600 italic">
                Scanning for paired devices...
              </div>
            ) : devices.length === 0 ? (
              <div className="py-12 text-center text-zinc-600 italic border border-dashed border-zinc-800 rounded-2xl">
                No devices linked. Use the QR code to pair your phone.
              </div>
            ) : (
              devices.map((device, i) => (
                <motion.div
                  key={device.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Card className="bg-zinc-900/40 border-zinc-800 p-5 hover:bg-zinc-900/60 transition-all group backdrop-blur-sm">
                    <div className="flex items-center gap-5">
                      <div className="p-3.5 rounded-2xl bg-zinc-800 text-zinc-400 group-hover:text-blue-400 transition-colors">
                        {device.type === 'desktop' ? <Monitor className="w-6 h-6" /> : <Smartphone className="w-6 h-6" />}
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-semibold text-lg">{device.name}</h4>
                            <div className="flex items-center gap-3 mt-1">
                              <Badge className="bg-emerald-500/10 text-emerald-500 border-emerald-500/20 text-[10px] px-2">
                                Online
                              </Badge>
                              <span className="text-xs text-zinc-600">Active {new Date(device.lastSeen).toLocaleTimeString()}</span>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Button variant="ghost" size="icon" className="text-zinc-500 hover:text-red-500 rounded-full">
                              <Unlink className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
