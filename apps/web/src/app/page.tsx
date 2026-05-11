"use client"

import { Button } from "@/components/ui/button"
import { Navbar } from "@/components/layout/navbar"
import { LivePanel } from "@/components/dashboard/live-panel"
import { WebsocketIndicator } from "@/components/status/websocket-indicator"
import { motion } from "framer-motion"
import { Zap, Shield, Smartphone, Command, Layout, Cpu, ChevronRight, Activity } from "lucide-react"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background selection:bg-primary/20">
      <Navbar />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 overflow-hidden">
          <div className="container px-4 mx-auto relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-4xl mx-auto text-center"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-8">
                <WebsocketIndicator />
                <span className="text-xs font-medium text-primary uppercase tracking-wider">Engine Status</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/60">
                Control Your Desktop <br /> From Your Smartphone
              </h1>
              
              <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
                Experience ultra-low latency remote control. Type, execute commands, and manage your laptop's typing engine from anywhere in your room.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button size="lg" className="h-12 px-8 text-base shadow-lg shadow-primary/20">
                  Start Remote Session
                  <ChevronRight className="ml-2 w-4 h-4" />
                </Button>
                <Button size="lg" variant="outline" className="h-12 px-8 text-base bg-secondary/30">
                  View Documentation
                </Button>
              </div>
            </motion.div>
            
            {/* Live Panel Preview */}
            <div className="mt-24 max-w-5xl mx-auto">
              <LivePanel />
            </div>
          </div>
          
          {/* Background Decorations */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 pointer-events-none">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[128px]" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[128px]" />
          </div>
        </section>

        {/* Features Section */}
        <section className="py-24 bg-secondary/20">
          <div className="container px-4 mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <FeatureCard 
                icon={<Smartphone className="w-6 h-6 text-primary" />}
                title="Mobile First"
                description="Optimized for touch controls with a clean, responsive interface for every smartphone."
              />
              <FeatureCard 
                icon={<Zap className="w-6 h-6 text-primary" />}
                title="Zero Lag"
                description="Engineered with Socket.IO for near-instant response times between phone and laptop."
              />
              <FeatureCard 
                icon={<Shield className="w-6 h-6 text-primary" />}
                title="Secure Pairing"
                description="Encrypted websocket communication with unique session rooms for every device."
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 border-t border-border/40">
        <div className="container px-4 mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Command className="w-6 h-6 text-primary" />
            <span className="font-bold tracking-tight">AutoTyper</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2026 AutoTyper Systems. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="p-8 rounded-2xl bg-card border border-border/40 shadow-sm"
    >
      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">
        {description}
      </p>
    </motion.div>
  )
}
