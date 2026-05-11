"use client";

import React, { useState, useEffect, useRef, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { 
  Keyboard, 
  Send, 
  Zap, 
  Wifi, 
  WifiOff, 
  History, 
  Settings2, 
  Trash2, 
  Clock,
  Terminal,
  Activity,
  Box,
  ChevronLeft,
  Smartphone,
  ShieldCheck,
  Pause,
  Play,
  Monitor
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useSocket } from "@/hooks/useSocket";
import { useStore } from "@/hooks/useStore";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

function ControllerContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  
  const [inputText, setInputText] = useState("");
  const { connected, authenticatedDevice, sessionToken, setAuthenticatedDevice, logout } = useStore();
  const { socket } = useSocket();
  const [isTyping, setIsTyping] = useState(false);
  const [status, setStatus] = useState<any>(null);
  const [queue, setQueue] = useState<any[]>([]);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!socket || !connected) return;

    // Handle auto-pairing from URL token
    if (token && !authenticatedDevice) {
      socket.emit('authenticate', { 
        token, 
        deviceName: "Mobile Controller", 
        deviceType: "mobile" 
      }, (response: any) => {
        if (response.success) {
          setAuthenticatedDevice({
            id: response.deviceId,
            name: "Mobile Controller",
            type: "mobile",
            status: "online",
            lastSeen: new Date().toISOString()
          }, token);
        }
      });
    }

    socket.on("typing-complete", () => {
      setIsTyping(false);
    });

    socket.on("typing-error", (err: any) => {
      setIsTyping(false);
    });

    // Request initial status
    const fetchStatus = () => {
      socket.emit('status:request', {}, (response: any) => {
        if (response?.success) {
          setStatus(response.typing);
          setQueue(response.queue || []);
        }
      });
    };

    fetchStatus();
    const interval = setInterval(fetchStatus, 2000);

    return () => {
      socket.off("typing-complete");
      socket.off("typing-error");
      clearInterval(interval);
    };
  }, [socket, connected, token, authenticatedDevice, setAuthenticatedDevice]);

  const handleSend = () => {
    if (!inputText.trim() || !socket || !connected) return;

    setIsTyping(true);
    socket.emit("type-text", { 
      text: inputText, 
      interval: 0.01 
    });
    setInputText("");
    if (textareaRef.current) textareaRef.current.focus();
  };

  const handleStop = () => {
    if (!socket) return;
    socket.emit("type:stop", {});
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && e.ctrlKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="min-h-screen bg-black text-zinc-100 font-sans selection:bg-blue-500/30 pb-20 overflow-x-hidden">
      {/* Background Orbs */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-blue-600/10 blur-[140px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[60%] h-[60%] bg-sky-600/5 blur-[140px] rounded-full" />
      </div>

      <header className="sticky top-0 z-50 backdrop-blur-xl bg-black/80 border-b border-zinc-800/50 px-6 py-4 flex justify-between items-center shadow-2xl">
        <div className="flex items-center gap-4">
          <Link href="/dashboard" className="p-2 hover:bg-zinc-900 rounded-lg transition-colors text-zinc-400">
            <ChevronLeft className="w-5 h-5" />
          </Link>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-600/20 rounded-xl border border-blue-500/30">
              <Zap className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <h1 className="font-bold tracking-tight text-base uppercase">Neural <span className="text-blue-400">Bridge</span></h1>
              <div className="flex items-center gap-1.5 mt-0.5">
                <div className={`w-1.5 h-1.5 rounded-full ${connected ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'}`} />
                <span className="text-[10px] uppercase tracking-widest font-bold text-zinc-500">
                  {connected ? "Sync Active" : "Disconnected"}
                </span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="h-7 bg-blue-500/10 border-blue-500/20 text-blue-400 text-[10px] uppercase font-bold">
            v2.0
          </Badge>
          {authenticatedDevice && (
            <button onClick={logout} className="p-2 hover:bg-rose-500/10 rounded-lg transition-colors text-zinc-600 hover:text-rose-400">
              <WifiOff className="w-5 h-5" />
            </button>
          )}
        </div>
      </header>

      <main className="relative z-10 px-4 py-8 max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        {!connected && (
          <div className="lg:col-span-3 mb-2 p-5 rounded-3xl bg-rose-500/10 border border-rose-500/20 flex items-center gap-4 text-rose-400 backdrop-blur-md shadow-xl">
            <div className="p-3 bg-rose-500/20 rounded-2xl">
              <WifiOff className="w-6 h-6 shrink-0" />
            </div>
            <div className="text-sm">
              <p className="font-bold text-lg">Hardware Bridge Offline</p>
              <p className="opacity-80">Verify the Python Typing Engine is active on port 4000.</p>
            </div>
          </div>
        )}

        {/* Main Input Section */}
        <div className="lg:col-span-2 space-y-8">
          <div className="space-y-4">
            <div className="flex justify-between items-end px-2">
              <div>
                <h2 className="text-xl font-bold mb-1">Live Transmit</h2>
                <p className="text-xs text-zinc-500 uppercase tracking-widest font-bold">Input text for remote execution</p>
              </div>
              <Badge variant="secondary" className="bg-zinc-900 text-zinc-500 font-mono text-[10px]">
                {inputText.length} CHARS
              </Badge>
            </div>
            
            <div className="relative group">
              <textarea 
                ref={textareaRef}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="What should I type for you? (Ctrl+Enter to send)"
                className="w-full min-h-[320px] bg-zinc-900/40 border border-zinc-800 rounded-[2.5rem] px-8 py-7 text-xl focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500/40 transition-all placeholder:text-zinc-700 resize-none group-hover:bg-zinc-900/60 font-mono shadow-2xl backdrop-blur-sm"
                disabled={!connected || isTyping}
              />
              
              <div className="absolute bottom-8 right-8 flex gap-4">
                <button 
                  onClick={handleStop}
                  className="bg-zinc-800/80 hover:bg-rose-900/30 text-zinc-400 hover:text-rose-400 p-5 rounded-3xl border border-zinc-700 hover:border-rose-500/30 transition-all shadow-xl backdrop-blur-md"
                  title="Emergency Stop"
                >
                  <Pause className="w-6 h-6" />
                </button>
                <button 
                  onClick={handleSend}
                  disabled={!connected || !inputText.trim() || isTyping}
                  className="bg-blue-600 hover:bg-blue-500 disabled:bg-zinc-800 disabled:text-zinc-600 text-white px-10 rounded-3xl shadow-2xl shadow-blue-900/40 transition-all flex items-center gap-4 font-black uppercase tracking-widest text-sm"
                >
                  {isTyping ? (
                    <div className="flex items-center gap-2">
                      <Clock className="w-5 h-5 animate-spin" />
                      <span>Sending</span>
                    </div>
                  ) : (
                    <>
                      <span>Transmit</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Status Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {[
              { label: "Engine State", value: status?.state || "Standby", icon: Activity, color: "text-blue-400" },
              { label: "Tasks in Queue", value: queue.length || 0, icon: Box, color: "text-yellow-400" },
              { label: "Baud Rate", value: `${status?.speed || 60} WPM`, icon: Zap, color: "text-emerald-400" },
              { label: "Sync Latency", value: `~2ms`, icon: Activity, color: "text-sky-400" },
            ].map((metric, i) => (
              <div key={i} className="p-5 rounded-3xl bg-zinc-900/40 border border-zinc-800/50 flex flex-col gap-2 backdrop-blur-md shadow-lg group hover:border-blue-500/20 transition-all">
                <div className="flex items-center gap-2 text-zinc-600 mb-1">
                  <metric.icon className="w-3.5 h-3.5" />
                  <span className="text-[10px] uppercase font-black tracking-widest">{metric.label}</span>
                </div>
                <span className={`text-xl font-black font-mono ${metric.color} capitalize`}>{metric.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          {/* Security Node */}
          <div className="p-7 rounded-[2rem] bg-zinc-900/40 border border-zinc-800/50 space-y-6 backdrop-blur-md shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5">
              <ShieldCheck className="w-20 h-20 text-blue-500" />
            </div>
            
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-zinc-500 flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]" />
              Security Context
            </h3>
            
            {authenticatedDevice ? (
              <div className="space-y-5">
                <div className="flex items-center gap-5">
                  <div className="p-4 bg-blue-500/10 rounded-2xl border border-blue-500/20">
                    <Smartphone className="w-7 h-7 text-blue-500" />
                  </div>
                  <div>
                    <p className="font-black text-base">{authenticatedDevice.name}</p>
                    <div className="flex items-center gap-2">
                      <Badge className="bg-emerald-500/10 text-emerald-500 border-none h-4 px-1.5 text-[8px] font-black uppercase">Verified</Badge>
                      <p className="text-[9px] text-zinc-600 uppercase font-bold tracking-tighter">Mobile Node</p>
                    </div>
                  </div>
                </div>
                <div className="pt-4 border-t border-zinc-800/50">
                  <div className="flex justify-between items-center text-[10px] font-mono text-zinc-600">
                    <span className="uppercase font-black">Session Hash</span>
                    <span className="text-blue-500/80 font-bold">{authenticatedDevice.id.substring(0, 8)}...</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="py-6 text-center space-y-4">
                <div className="inline-flex p-5 bg-yellow-500/10 rounded-[1.5rem]">
                  <Wifi className="w-10 h-10 text-yellow-500/50" />
                </div>
                <p className="text-xs text-zinc-500 leading-relaxed font-medium">
                  Remote handshake incomplete. Link via Dashboard to enable encrypted transmission.
                </p>
                <Link href="/dashboard/devices" className="inline-block text-xs font-black text-blue-400 hover:text-blue-300 uppercase tracking-widest border-b border-blue-400/20 pb-0.5">
                  Link Device →
                </Link>
              </div>
            )}
          </div>

          {/* Queue Monitor */}
          <div className="p-7 rounded-[2rem] bg-zinc-900/40 border border-zinc-800/50 space-y-6 backdrop-blur-md shadow-xl">
            <div className="flex justify-between items-center">
              <h3 className="text-xs font-black uppercase tracking-[0.2em] text-zinc-500 flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                Task Pipeline
              </h3>
              <Badge variant="secondary" className="text-[10px] bg-zinc-800 text-zinc-500 border-none font-black h-6 px-3">
                {queue.length} ACTIVE
              </Badge>
            </div>

            <div className="space-y-3 max-h-[380px] overflow-y-auto pr-2 custom-scrollbar">
              {queue.length === 0 ? (
                <div className="py-12 text-center text-zinc-700 font-bold uppercase tracking-widest text-[10px] border border-dashed border-zinc-800 rounded-2xl">
                  Pipeline Empty
                </div>
              ) : (
                queue.map((item, idx) => (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    key={idx} 
                    className="p-4 bg-zinc-800/30 rounded-2xl border border-zinc-800/50 text-[11px] group hover:border-blue-500/30 transition-all shadow-sm"
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-zinc-600 font-mono font-bold">NODE_{idx + 1}</span>
                      <span className="text-blue-400 font-black uppercase tracking-widest text-[9px]">Transmitting</span>
                    </div>
                    <p className="text-zinc-400 truncate group-hover:text-zinc-200 font-medium">{item.text}</p>
                  </motion.div>
                ))
              )}
            </div>
          </div>
        </div>
      </main>

      <footer className="fixed bottom-8 left-0 w-full text-center pointer-events-none opacity-20">
        <p className="text-[9px] uppercase tracking-[0.5em] font-black">Neural Bridge Protocol • Encrypted End-to-End</p>
      </footer>
    </div>
  );
}

export default function MobileController() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-black flex items-center justify-center text-blue-500 font-black tracking-[0.2em] uppercase">Initializing Neural Bridge...</div>}>
      <ControllerContent />
    </Suspense>
  );
}
