"use client"

import React from "react"
import { motion } from "framer-motion"
import { 
  Settings as SettingsIcon, 
  Database, 
  Wifi, 
  Zap, 
  Shield, 
  Moon, 
  Sun,
  Monitor,
  Save,
  Trash2
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { useStore } from "@/hooks/useStore"

export default function SettingsPage() {
  const { settings, updateSettings } = useStore()

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Settings</h1>
        <p className="text-zinc-500">Configure your typing engine and network parameters.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Network Settings */}
        <Card className="bg-zinc-900/40 border-zinc-800">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Wifi className="w-4 h-4 text-blue-500" />
              <CardTitle className="text-lg">Network Bridge</CardTitle>
            </div>
            <CardDescription>Connection parameters for the backend server.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-400">Backend IP Address</label>
              <Input 
                value={settings.backendIp} 
                onChange={(e) => updateSettings({ backendIp: e.target.value })}
                className="bg-zinc-950 border-zinc-800"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-400">Port</label>
              <Input 
                value={settings.backendPort} 
                onChange={(e) => updateSettings({ backendPort: e.target.value })}
                className="bg-zinc-950 border-zinc-800"
              />
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-zinc-950 border border-zinc-800">
              <div className="space-y-0.5">
                <p className="text-sm font-medium">Auto Reconnect</p>
                <p className="text-xs text-zinc-500">Reconnect automatically on disconnect.</p>
              </div>
              <Switch checked={settings.autoReconnect} onCheckedChange={(val) => updateSettings({ autoReconnect: val })} />
            </div>
          </CardContent>
        </Card>

        {/* Engine Settings */}
        <Card className="bg-zinc-900/40 border-zinc-800">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-yellow-500" />
              <CardTitle className="text-lg">Typing Engine</CardTitle>
            </div>
            <CardDescription>Performance and behavior adjustments.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-sm font-medium text-zinc-400">Global Delay (seconds)</label>
                <Badge variant="outline">{settings.typingSpeed}s</Badge>
              </div>
              <input 
                type="range" 
                min="0.001" 
                max="0.5" 
                step="0.005"
                value={settings.typingSpeed}
                onChange={(e) => updateSettings({ typingSpeed: parseFloat(e.target.value) })}
                className="w-full accent-primary"
              />
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-zinc-950 border border-zinc-800">
              <div className="space-y-0.5">
                <p className="text-sm font-medium">Dark Mode</p>
                <p className="text-xs text-zinc-500">Use high-contrast dark interface.</p>
              </div>
              <Switch checked={settings.darkMode} onCheckedChange={(val) => updateSettings({ darkMode: val })} />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-end gap-4">
        <Button variant="ghost" className="text-red-500 hover:text-red-400 hover:bg-red-500/10">
          <Trash2 className="w-4 h-4 mr-2" />
          Reset Defaults
        </Button>
        <Button className="bg-primary hover:opacity-90 gap-2 px-8">
          <Save className="w-4 h-4" />
          Save Changes
        </Button>
      </div>
    </div>
  )
}
