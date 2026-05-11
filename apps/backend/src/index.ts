import Fastify from 'fastify';
import cors from '@fastify/cors';
import { Server } from 'socket.io';
import dotenv from 'dotenv';
import { exec } from 'child_process';
import path from 'path';
import os from 'os';

dotenv.config();

const fastify = Fastify({
  logger: true
});

fastify.register(cors, {
  origin: "*",
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"]
});

// Temporary in-memory storage for pairing tokens and devices
const pairingTokens = new Map<string, { expires: number }>();
const pairedDevices = new Map<string, { name: string, type: string, lastSeen: string }>();

// Health check endpoint
fastify.get('/health', async (request, reply) => {
  return { status: 'ok', timestamp: new Date().toISOString() };
});

// Network info endpoint
fastify.get('/network/info', async (request, reply) => {
  const interfaces = os.networkInterfaces();
  const addresses: string[] = [];
  
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]!) {
      if (iface.family === 'IPv4' && !iface.internal) {
        addresses.push(iface.address);
      }
    }
  }

  return { 
    success: true, 
    host: addresses[0] || 'localhost',
    addresses 
  };
});

// New pairing token endpoint
fastify.post('/pairing/new', async (request, reply) => {
  const token = Math.random().toString(36).substring(2, 10).toUpperCase();
  pairingTokens.set(token, { expires: Date.now() + 5 * 60 * 1000 }); // 5 min expiry
  return { success: true, token, expiresAt: new Date(Date.now() + 5 * 60 * 1000).toISOString() };
});

// List paired devices
fastify.get('/devices', async (request, reply) => {
  return { 
    success: true, 
    devices: Array.from(pairedDevices.entries()).map(([id, info]) => ({ id, ...info }))
  };
});

const start = async () => {
  try {
    const port = 4000;
    await fastify.listen({ port, host: '0.0.0.0' });
    
    const io = new Server(fastify.server, {
      cors: {
        origin: "*",
        methods: ["GET", "POST"]
      }
    });

    const broadcastLog = (level: string, message: string, source: string) => {
      io.emit('system-log', {
        level,
        message,
        source,
        timestamp: new Date().toISOString()
      });
    };

    // Telemetry loop
    setInterval(() => {
      io.emit('system-status', {
        backend: true,
        websocket: true,
        typingEngine: true,
        database: true,
        pairedDevices: pairedDevices.size,
        totalTasks: 1284,
        queueActive: false,
        uptime: process.uptime(),
        timestamp: new Date().toISOString()
      });
    }, 5000);

    io.on('connection', (socket) => {
      console.log('Client connected:', socket.id);
      
      socket.on('authenticate', (data, callback) => {
        const { token, deviceName, deviceType } = data;
        if (pairingTokens.has(token)) {
          const deviceId = Math.random().toString(36).substring(7);
          pairedDevices.set(deviceId, { 
            name: deviceName || 'Mobile Device', 
            type: deviceType || 'mobile',
            lastSeen: new Date().toISOString()
          });
          pairingTokens.delete(token);
          broadcastLog('success', `Device paired: ${deviceName}`, 'Security');
          callback({ success: true, deviceId });
        } else {
          callback({ success: false, error: 'Invalid or expired token' });
        }
      });

      socket.on('status:request', (data, callback) => {
        callback({
          success: true,
          typing: {
            state: 'idle',
            queueLength: 0,
            speed: 60,
            estimatedTimeRemaining: 0
          },
          queue: []
        });
      });

      socket.on('type-text', (data) => {
        const { text, interval = 0.01 } = data;
        if (!text) return;

        broadcastLog('info', `Typing request: "${text.substring(0, 20)}..."`, 'Bridge');

        const pythonScriptPath = path.join(__dirname, 'engine.py');
        const escapedText = text.replace(/"/g, '\\"');
        
        const pythonPath = 'C:\\\\Users\\\\admin\\\\AppData\\\\Local\\\\Programs\\\\Python\\\\Python313\\\\python.exe';
        const command = `"${pythonPath}" "${pythonScriptPath}" "${escapedText}" ${interval}`;

        exec(command, (error, stdout, stderr) => {
          if (error) {
            broadcastLog('error', `Python error: ${error.message}`, 'Engine');
            socket.emit('typing-error', { message: error.message });
            return;
          }
          broadcastLog('success', `Typing complete: ${stdout.trim()}`, 'Engine');
          socket.emit('typing-complete', { success: true });
        });
      });

      socket.on('disconnect', () => {
        // Log disconnection
      });
    });

    console.log(`Backend server listening on ${port}`);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
