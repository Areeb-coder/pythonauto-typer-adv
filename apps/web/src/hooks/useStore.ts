"use client";

import { create } from "zustand";

interface Settings {
  backendIp: string;
  backendPort: string;
  typingSpeed: number;
  darkMode: boolean;
  autoReconnect: boolean;
}

interface SystemStatus {
  backend: boolean;
  websocket: boolean;
  typingEngine: boolean;
  database: boolean;
  pairedDevices: number;
  totalTasks: number;
  queueActive: boolean;
  uptime: number;
  timestamp: string;
}

interface LogEntry {
  id: string;
  timestamp: string;
  level: "info" | "warn" | "error" | "success";
  message: string;
  source: string;
}

interface Macro {
  id: string;
  name: string;
  content: string;
  category: string;
  lastUsed?: string;
}

interface Device {
  id: string;
  name: string;
  type: "mobile" | "desktop";
  status: "online" | "offline";
  lastSeen: string;
}

interface AppState {
  connected: boolean;
  setConnected: (value: boolean) => void;

  socketConnected: boolean;
  setSocketConnected: (value: boolean) => void;

  settings: Settings;
  updateSettings: (partial: Partial<Settings>) => void;

  systemStatus: SystemStatus | null;
  setSystemStatus: (status: SystemStatus | null) => void;

  logs: LogEntry[];
  addLog: (log: Omit<LogEntry, "id" | "timestamp">) => void;
  clearLogs: () => void;

  macros: Macro[];
  addMacro: (macro: Omit<Macro, "id">) => void;
  removeMacro: (id: string) => void;

  devices: Device[];
  setDevices: (devices: Device[]) => void;

  // Authentication
  authenticatedDevice: Device | null;
  sessionToken: string | null;
  setAuthenticatedDevice: (device: Device | null, token: string | null) => void;
  logout: () => void;
}

const defaultSettings: Settings = {
  backendIp: typeof window !== "undefined" ? window.location.hostname : "localhost",
  backendPort: "4000",
  typingSpeed: 0.01,
  darkMode: true,
  autoReconnect: true,
};

export const useStore = create<AppState>((set) => ({
  connected: false,
  setConnected: (value) => set({ connected: value }),

  socketConnected: false,
  setSocketConnected: (value) => set({ socketConnected: value }),

  settings: defaultSettings,
  updateSettings: (partial) =>
    set((state) => ({ settings: { ...state.settings, ...partial } })),

  systemStatus: null,
  setSystemStatus: (status) => set({ systemStatus: status }),

  logs: [],
  addLog: (log) =>
    set((state) => ({
      logs: [
        {
          ...log,
          id: Math.random().toString(36).substring(7),
          timestamp: new Date().toISOString(),
        },
        ...state.logs,
      ].slice(0, 100),
    })),
  clearLogs: () => set({ logs: [] }),

  macros: [
    { id: "1", name: "Quick Hello", content: "Hello, how can I help you today?", category: "General" },
    { id: "2", name: "Git Status", content: "git status", category: "Dev" },
    { id: "3", name: "Python Main", content: "if __name__ == '__main__':\n    main()", category: "Dev" },
  ],
  addMacro: (macro) =>
    set((state) => ({
      macros: [
        ...state.macros,
        { ...macro, id: Math.random().toString(36).substring(7) },
      ],
    })),
  removeMacro: (id) =>
    set((state) => ({
      macros: state.macros.filter((m) => m.id !== id),
    })),

  devices: [],
  setDevices: (devices) => set({ devices }),

  authenticatedDevice: null,
  sessionToken: null,
  setAuthenticatedDevice: (device, token) => set({ authenticatedDevice: device, sessionToken: token }),
  logout: () => set({ authenticatedDevice: null, sessionToken: null }),
}));
