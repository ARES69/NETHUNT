import React from 'react';
import { NetworkDevice } from '../types';
import { getDeviceIcon, getDeviceColor } from '../data/networkData';

interface DeviceDetailsProps {
  device: NetworkDevice | null;
  onClose: () => void;
}

export default function DeviceDetails({ device, onClose }: DeviceDetailsProps) {
  if (!device) {
    return (
      <div className="flex items-center justify-center h-full text-gray-500 text-sm">
        <div className="text-center">
          <div className="text-4xl mb-2">🔍</div>
          <p>Select a device to view details</p>
        </div>
      </div>
    );
  }

  const color = getDeviceColor(device.type);

  return (
    <div className="h-full overflow-y-auto custom-scrollbar">
      {/* Header */}
      <div className="p-3 border-b border-gray-700" style={{ backgroundColor: `${color}15` }}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-3xl">{getDeviceIcon(device.type)}</span>
            <div>
              <h3 className="text-sm font-bold text-white">{device.hostname}</h3>
              <p className="text-[11px] text-gray-400">{device.vendor} • {device.type}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-6 h-6 flex items-center justify-center rounded bg-gray-700 hover:bg-gray-600 text-gray-400 hover:text-white transition-colors"
          >
            ✕
          </button>
        </div>
      </div>

      {/* Info Grid */}
      <div className="p-3 space-y-3">
        {/* Status */}
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-gray-800 rounded-lg p-2">
            <div className="text-[10px] text-gray-500 uppercase">Status</div>
            <div className={`text-sm font-medium ${device.status === 'online' ? 'text-green-400' : 'text-red-400'}`}>
              ● {device.status}
            </div>
          </div>
          <div className="bg-gray-800 rounded-lg p-2">
            <div className="text-[10px] text-gray-500 uppercase">Latency</div>
            <div className="text-sm font-medium text-blue-300">
              {device.latency ? `${device.latency}ms` : 'N/A'}
            </div>
          </div>
        </div>

        {/* Network Info */}
        <div className="bg-gray-800 rounded-lg p-3">
          <h4 className="text-[11px] text-gray-400 uppercase mb-2 font-semibold">Network Information</h4>
          <div className="space-y-1.5">
            <div className="flex justify-between">
              <span className="text-[11px] text-gray-500">IP Address</span>
              <span className="text-[11px] text-blue-300 font-mono">{device.ip}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[11px] text-gray-500">MAC Address</span>
              <span className="text-[11px] text-gray-300 font-mono">{device.mac}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[11px] text-gray-500">Hostname</span>
              <span className="text-[11px] text-gray-300 font-mono">{device.hostname}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[11px] text-gray-500">Vendor</span>
              <span className="text-[11px] text-gray-300">{device.vendor}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[11px] text-gray-500">Device Type</span>
              <span className="text-[11px] text-gray-300 capitalize">{device.type.replace('_', ' ')}</span>
            </div>
          </div>
        </div>

        {/* Open Ports */}
        {device.ports && device.ports.length > 0 && (
          <div className="bg-gray-800 rounded-lg p-3">
            <h4 className="text-[11px] text-gray-400 uppercase mb-2 font-semibold">Open Ports</h4>
            <div className="flex flex-wrap gap-1">
              {device.ports.map((port) => (
                <span
                  key={port}
                  className="px-2 py-0.5 bg-gray-700 rounded text-[10px] font-mono text-green-300 border border-gray-600"
                >
                  {port} ({getPortService(port)})
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Connections */}
        {device.connectedTo && device.connectedTo.length > 0 && (
          <div className="bg-gray-800 rounded-lg p-3">
            <h4 className="text-[11px] text-gray-400 uppercase mb-2 font-semibold">Connected To</h4>
            <div className="space-y-1">
              {device.connectedTo.map((connId) => (
                <div key={connId} className="flex items-center gap-2 text-[11px]">
                  <span className="text-blue-400">→</span>
                  <span className="text-gray-300 font-mono">{connId}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="bg-gray-800 rounded-lg p-3">
          <h4 className="text-[11px] text-gray-400 uppercase mb-2 font-semibold">Quick Actions</h4>
          <div className="grid grid-cols-2 gap-1.5">
            <button className="px-2 py-1.5 bg-blue-600/20 border border-blue-600/50 rounded text-[10px] text-blue-300 hover:bg-blue-600/30 transition-colors">
              🏓 Ping
            </button>
            <button className="px-2 py-1.5 bg-green-600/20 border border-green-600/50 rounded text-[10px] text-green-300 hover:bg-green-600/30 transition-colors">
              🔍 Traceroute
            </button>
            <button className="px-2 py-1.5 bg-purple-600/20 border border-purple-600/50 rounded text-[10px] text-purple-300 hover:bg-purple-600/30 transition-colors">
              🔌 Port Scan
            </button>
            <button className="px-2 py-1.5 bg-orange-600/20 border border-orange-600/50 rounded text-[10px] text-orange-300 hover:bg-orange-600/30 transition-colors">
              📊 Bandwidth
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function getPortService(port: number): string {
  const services: Record<number, string> = {
    20: 'FTP-D',
    21: 'FTP',
    22: 'SSH',
    23: 'Telnet',
    25: 'SMTP',
    53: 'DNS',
    80: 'HTTP',
    110: 'POP3',
    139: 'NetBIOS',
    143: 'IMAP',
    161: 'SNMP',
    443: 'HTTPS',
    445: 'SMB',
    554: 'RTSP',
    993: 'IMAPS',
    995: 'POP3S',
    3306: 'MySQL',
    3389: 'RDP',
    5432: 'PgSQL',
    5000: 'UPnP',
    5001: 'HTTPS-Alt',
    8000: 'HTTP-Alt',
    8080: 'HTTP-Proxy',
    8291: 'Winbox',
    9100: 'Print',
  };
  return services[port] || 'Unknown';
}
