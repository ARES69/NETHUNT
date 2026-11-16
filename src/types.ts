export type DeviceType = 
  | 'router'
  | 'switch'
  | 'computer'
  | 'laptop'
  | 'smartphone'
  | 'tablet'
  | 'printer'
  | 'server'
  | 'nas'
  | 'camera'
  | 'iot'
  | 'access_point'
  | 'firewall'
  | 'unknown';

export interface NetworkDevice {
  id: string;
  ip: string;
  mac: string;
  hostname: string;
  type: DeviceType;
  vendor: string;
  status: 'online' | 'offline' | 'scanning';
  latency?: number;
  ports?: number[];
  connectedTo?: string[];
  position?: { x: number; y: number };
}

export interface ScanState {
  isScanning: boolean;
  progress: number;
  currentSubnet: string;
  devicesFound: number;
  scanTime: number;
}

export interface WindowState {
  id: string;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex: number;
}
