"use client"

import { Activity, Clock, Zap, MousePointer2, Download, Filter, Calendar } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from "recharts"

const data = [
  { time: "09:00", speed: 45, accuracy: 98, tasks: 12 },
  { time: "10:00", speed: 52, accuracy: 99, tasks: 18 },
  { time: "11:00", speed: 48, accuracy: 97, tasks: 15 },
  { time: "12:00", speed: 61, accuracy: 100, tasks: 22 },
  { time: "13:00", speed: 55, accuracy: 99, tasks: 19 },
  { time: "14:00", speed: 67, accuracy: 98, tasks: 25 },
  { time: "15:00", speed: 59, accuracy: 99, tasks: 21 },
]

export default function AnalyticsPage() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">System Analytics</h1>
          <p className="text-zinc-500">Track your typing performance and engine metrics.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Calendar className="w-4 h-4 mr-2" />
            Last 24 Hours
          </Button>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Report
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Avg. Latency", value: "14ms", icon: Activity, trend: "-2ms", color: "text-blue-500" },
          { label: "Max Speed", value: "85 c/s", icon: Zap, trend: "+5%", color: "text-yellow-500" },
          { label: "Daily Tasks", value: "1,284", icon: MousePointer2, trend: "+12%", color: "text-green-500" },
          { label: "Uptime", value: "99.9%", icon: Clock, trend: "Stable", color: "text-purple-500" },
        ].map((stat, idx) => (
          <Card key={idx} className="bg-zinc-950 border-zinc-800">
            <CardContent className="p-4 flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-zinc-500 uppercase tracking-wider">{stat.label}</p>
                <p className="text-2xl font-bold mt-1">{stat.value}</p>
                <p className="text-[10px] mt-1 font-semibold text-zinc-400">
                  <span className={stat.color}>{stat.trend}</span> vs yesterday
                </p>
              </div>
              <div className="p-2 bg-zinc-900 rounded-lg">
                <stat.icon className="w-5 h-5 text-zinc-400" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-zinc-950 border-zinc-800">
          <CardHeader>
            <CardTitle className="text-lg">Typing Velocity</CardTitle>
            <CardDescription>Characters per second over time</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px] w-full pr-6">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorSpeed" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#27272a" />
                <XAxis dataKey="time" stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: "#09090b", border: "1px solid #27272a", borderRadius: "8px" }}
                  itemStyle={{ color: "#a1a1aa" }}
                />
                <Area type="monotone" dataKey="speed" stroke="#8b5cf6" fillOpacity={1} fill="url(#colorSpeed)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="bg-zinc-950 border-zinc-800">
          <CardHeader>
            <CardTitle className="text-lg">Task Distribution</CardTitle>
            <CardDescription>Number of automated tasks processed</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px] w-full pr-6">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#27272a" />
                <XAxis dataKey="time" stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: "#09090b", border: "1px solid #27272a", borderRadius: "8px" }}
                  itemStyle={{ color: "#a1a1aa" }}
                />
                <Line type="stepAfter" dataKey="tasks" stroke="#f59e0b" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
