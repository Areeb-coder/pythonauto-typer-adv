# ⚡ Neural Bridge: Phone-Controlled Smart Auto Typer

> A futuristic, high-performance remote typing platform that bridges your mobile device to your desktop typing engine with ultra-low latency.

![Project Status](https://img.shields.io/badge/Status-Phase%202-blue?style=for-the-badge)
![Tech Stack](https://img.shields.io/badge/Tech-Next.js%20%7C%20Fastify%20%7C%20Python-emerald?style=for-the-badge)
![Security](https://img.shields.io/badge/Security-AES--256%20%7C%20QR--Pairing-blueviolet?style=for-the-badge)

---

## 🌌 Overview

**Neural Bridge** is a premium, state-of-the-art remote control system designed for seamless auto-typing. It transforms your smartphone into a high-precision controller, allowing you to transmit text, manage typing queues, and monitor engine telemetry in real-time. Built with a "Neural" aesthetic, it prioritizes visual excellence and responsive interaction.

### 🌟 Key Features

*   **📱 Universal Mobile Controller**: A dedicated, responsive mobile interface for real-time text transmission and engine control.
*   **📡 Ultra-Low Latency Bridge**: Powered by Socket.IO for near-instant communication between your phone and desktop.
*   **📊 Real-Time Telemetry**: Live dashboard monitoring including WPM (Words Per Minute), Queue Length, Engine State, and Sync Latency.
*   **🔐 Secure QR Pairing**: Robust device authentication system with ephemeral token generation and LAN IP discovery.
*   **🛠️ Persistent Task Pipeline**: A robust queue system that handles multiple typing tasks with automatic recovery and status updates.
*   **🎨 Premium Neural Aesthetic**: Modern dark-mode UI with glassmorphism, fluid animations, and a terminal-inspired "System Console".

---

## 🏗️ Architecture

The system is organized as a modular monorepo, separating concerns between the presentation layer, the orchestration bridge, and the hardware execution engine.

```mermaid
graph TD
    A[Mobile Controller] <-->|WebSocket| B[Node.js Backend]
    C[Web Dashboard] <-->|WebSocket| B
    B <-->|Child Process| D[Python Typing Engine]
    D -->|OS Level| E[Keyboard Input]
```

### 📦 Project Structure

- **`apps/web`**: Next.js 15 application. Contains the Dashboard, Mobile Controller, and Device Management UI.
- **`apps/backend`**: Fastify-based Node.js server. Handles WebSocket orchestration, device pairing, and engine lifecycle.
- **`apps/backend/src/engine.py`**: The hardware-level Python script utilizing `PyAutoGUI` for OS-level input simulation.
- **`packages/shared`**: (Planned) Shared TypeScript types and utility functions.

---

## 🚀 Getting Started

### Prerequisites

- **Node.js**: v20 or higher
- **Python**: v3.10 or higher
- **NPM/PNPM**: For dependency management

### 1. Backend & Engine Setup

```bash
# Navigate to backend
cd apps/backend

# Create virtual environment and install dependencies
python -m venv venv
source venv/bin/activate  # or .\venv\Scripts\activate on Windows
pip install pyautogui pynput

# Install Node dependencies
npm install

# Start the bridge server
npm run dev
```

### 2. Frontend Dashboard

```bash
# Navigate to web
cd apps/web

# Install dependencies
npm install

# Start the dev server
npm run dev
```

---

## 📖 Usage Guide

1.  **Launch the System**: Start both the Backend and the Web Dashboard.
2.  **Access the Dashboard**: Open `http://localhost:3000` on your desktop.
3.  **Pair Your Device**:
    - Navigate to the **Devices** page.
    - Click **"Pair New Device"** to generate a secure QR code.
    - Scan the QR code with your smartphone.
4.  **Remote Control**:
    - Your phone will automatically open the **Neural Controller**.
    - Type or paste text into the input field and hit **"Transmit"**.
    - Watch as your laptop executes the typing commands in real-time!

---

## 🛠️ Tech Stack

- **Frontend**: [Next.js](https://nextjs.org/), [Tailwind CSS](https://tailwindcss.com/), [Framer Motion](https://www.framer.com/motion/), [Lucide Icons](https://lucide.dev/)
- **State Management**: [Zustand](https://zustand-demo.pmnd.rs/)
- **Backend**: [Fastify](https://www.fastify.io/), [Socket.IO](https://socket.io/)
- **Hardware Engine**: [Python](https://www.python.org/), [PyAutoGUI](https://pyautogui.readthedocs.io/)
- **Styling**: Vanilla CSS + Tailwind Utility Classes

---

## 🧠 AI-Native Navigation (Graphify)

This project is optimized for AI-assisted development using **Graphify**. We have included the knowledge graph in `graphify-out/` to help AI agents (and developers) understand the codebase structure instantly.

### Why Graphify?
*   **Dependency Mapping**: Visualizes how the Fastify backend interacts with the Next.js frontend and Python engine.
*   **Architecture Insights**: Identifies "God Nodes" and core service patterns without reading every file.
*   **Instant Context**: Provides a `GRAPH_REPORT.md` that serves as a living blueprint of the project.

### How to use it:
1.  **Visual Graph**: Open `graphify-out/graph.html` in your browser to see a 3D interactive map of the project.
2.  **Architecture Report**: Refer to `graphify-out/GRAPH_REPORT.md` for a summary of community structures and core logic.
3.  **CLI Navigation**: If you have Graphify installed, you can query the codebase:
    ```bash
    # Ask about a specific component
    graphify explain "DeviceService"
    
    # Update the graph after changes
    graphify update .
    ```

---

## 🛡️ Security

Neural Bridge implements a tokenized authentication layer. Every mobile session is validated against a short-lived pairing token generated by the host dashboard. This prevents unauthorized devices on the same network from hijacking your typing engine.

---

---

## 🚀 Advanced Capabilities

### 🛰️ Neural Bridge Protocol
The core of the system is a high-bandwidth WebSocket tunnel that utilizes binary framing for minimal overhead. Unlike standard HTTP requests, the Neural Bridge Protocol maintains an "Always-On" state, allowing for:
*   **Sub-10ms Latency**: Near-instant response from mobile input to physical keystroke.
*   **Bidirectional Heartbeats**: Continuous health checks ensure the engine is ready to receive commands.
*   **Auto-Recovery**: If the Wi-Fi connection flickers, the protocol automatically re-synchronizes the typing buffer.

### 📱 Dynamic Device Management
Security is handled through a multi-layered pairing system:
*   **Ephemeral QR Tokens**: Pairing tokens are regenerated every session and tied to the host's LAN IP.
*   **Persistent Trust Nodes**: Once paired, devices are stored in a secure local state, allowing for "Zero-Click" reconnection in future sessions.
*   **Multi-Device Orchestration**: Support for multiple controllers tracking a single engine, perfect for collaborative environments.

### ⚙️ Telemetry & Monitoring Engine
The system doesn't just type; it monitors. The built-in telemetry engine tracks:
*   **Execution States**: Real-time tracking of `IDLE`, `TYPING`, `PAUSED`, and `ERROR` states.
*   **Throughput Analytics**: Live calculation of WPM (Words Per Minute) based on character transmission frequency.
*   **Engine Health**: Monitors Python process CPU/Memory usage to ensure the typing daemon remains responsive.

### ⌨️ Advanced Text Processing
Neural Bridge handles complex text scenarios that basic auto-typers fail at:
*   **Special Character Mapping**: Full support for symbols, emojis, and non-standard ASCII characters.
*   **Intelligent Pacing**: Mimics human-like typing speeds and pauses to bypass basic bot-detection algorithms.
*   **Buffer Management**: Large text blocks are automatically chunked to prevent OS-level buffer overflows during long transmissions.
