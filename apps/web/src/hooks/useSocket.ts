"use client";

import { useState, useEffect } from "react";
import { socket } from "@/lib/socket";

export function useSocket() {
  const [connected, setConnected] = useState(socket.connected);
  const [latency, setLatency] = useState(0);

  useEffect(() => {
    function onConnect() {
      setConnected(true);
    }

    function onDisconnect() {
      setConnected(false);
    }

    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);

    // Update if already connected/disconnected
    setConnected(socket.connected);

    return () => {
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
    };
  }, []);

  return {
    socket,
    connected,
    latency,
  };
}
