export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  [key: string]: any;
}

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:4000';

export async function getNetworkInfo(): Promise<ApiResponse> {
  try {
    const res = await fetch(`${BACKEND_URL}/network/info`);
    if (!res.ok) throw new Error('Failed to fetch network info');
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

export async function generateQR(backendUrl: string, frontendUrl: string): Promise<ApiResponse> {
  try {
    const res = await fetch(`${BACKEND_URL}/pairing/new`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ backendUrl, frontendUrl })
    });
    if (!res.ok) throw new Error('Failed to generate pairing token');
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

export async function getDevices(): Promise<ApiResponse> {
  try {
    const res = await fetch(`${BACKEND_URL}/devices`);
    if (!res.ok) throw new Error('Failed to fetch devices');
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}
