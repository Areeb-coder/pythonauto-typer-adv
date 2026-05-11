"use client";

import { useEffect, useState } from "react";
import { socket } from "@/lib/socket";
import { useStore } from "@/hooks/useStore";

export function SocketProvider({ children }: { children: React.ReactNode }) {
  const { setConnected, setSystemStatus, addLog } = useStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    function onConnect() {
      setConnected(true);
      addLog({ level: "success", message: "Connected to backend server", source: "Network" });
    }

    function onDisconnect() {
      setConnected(false);
      addLog({ level: "error", message: "Disconnected from backend server", source: "Network" });
    }

    function onSystemStatus(status: any) {
      setSystemStatus(status);
    }

    function onSystemLog(log: any) {
      addLog(log);
    }

    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);
    socket.on("system-status", onSystemStatus);
    socket.on("system-log", onSystemLog);

    if (socket.connected) {
      setConnected(true);
    }

    return () => {
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
      socket.off("system-status", onSystemStatus);
      socket.off("system-log", onSystemLog);
    };
  }, [setConnected, setSystemStatus, addLog]);

  if (!mounted) {
    return <>{children}</>;
  }

  return <>{children}</>;
}
