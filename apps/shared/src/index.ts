export interface TypingOptions {
  interval: number;
  delay?: number;
  humanize?: boolean;
}

export interface TypingCommand {
  text: string;
  options: TypingOptions;
  timestamp: number;
}

export interface DeviceInfo {
  id: string;
  name: string;
  type: 'mobile' | 'desktop';
  lastActive: number;
}

export interface PairingSession {
  roomId: string;
  pairingCode: string;
  createdAt: number;
  expiresAt: number;
}
