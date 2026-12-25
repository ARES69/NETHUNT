import React from 'react';
import { NetworkDevice, DeviceType } from '../types';
import { getDeviceIcon, getDeviceColor } from '../data/networkData';

interface DashboardProps {
  devices: NetworkDevice[];
  isScanning: boolean;
  scanTime: number;
}

export default function Dashboard({ devices, isScanning, scanTime }: DashboardProps) {
  const onlineDevices = devices.filter(d => d.status === 'online').length;
  const offlineDevices = devices.filter(d => d.status === 'offline').length;
  const avgLatency = devices.length > 0 
    ? Math.round(devices.reduce((sum, d) => sum + (d.latency || 0), 0) / devices.length)
    : 0;
  const maxLatency = devices.length > 0 
    ? Math.max(...devices.map(d => d.latency || 0))
    : 0;
  const minLatency = devices.length > 0 
    ? Math.min(...devices.filter(d => d.latency && d.latency > 0).map(d => d.latency || 0))
    : 0;

  // Group by type
  const typeGroups = devices.reduce((acc, d) => {
    if (!acc[d.type]) acc[d.type] = [];
    acc[d.type].push(d);
    return acc;
  }, {} as Record<string, NetworkDevice[]>);

  // Top latency devices
  const topLatency = [...devices]
    .filter(d => d.latency && d.latency > 0)
    .sort((a, b) => (b.latency || 0) - (a.latency || 0))
    .slice(0, 5);

  // Port stats
  const allPorts = devices.flatMap(d => d.ports || []);
  const uniquePorts = new Set(allPorts);

  return (
    <div className="h-full overflow-y-auto custom-scrollbar p-4 bg-gray-900">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-white">📊 Network Dashboard</h2>
        <div className="flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full ${isScanning ? 'bg-yellow-400 animate-pulse' : 'bg-green-400'}`} />
          <span className="text-[11px] text-gray-400">
            {isScanning ? 'Scanning in progress...' : `Last scan: ${scanTime}s ago`}
          </span>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-3 mb-4">
        <div className="bg-gray-800 rounded-lg p-3 border border-gray-700">
          <div className="text-[10px] text-gray-500 uppercase">Total Devices</div>
          <div className="text-2xl font-bold text-white mt-1">{devices.length}</div>
          <div className="text-[10px] text-blue-400 mt-1">192.168.1.0/24</div>
        </div>
        <div className="bg-gray-800 rounded-lg p-3 border border-gray-700">
          <div className="text-[10px] text-gray-500 uppercase">Online</div>
          <div className="text-2xl font-bold text-green-400 mt-1">{onlineDevices}</div>
          <div className="text-[10px] text-gray-500 mt-1">
            {devices.length > 0 ? Math.round((onlineDevices / devices.length) * 100) : 0}% uptime
          </div>
        </div>
        <div className="bg-gray-800 rounded-lg p-3 border border-gray-700">
          <div className="text-[10px] text-gray-500 uppercase">Avg Latency</div>
          <div className="text-2xl font-bold text-blue-400 mt-1">{avgLatency}<span className="text-sm">ms</span></div>
          <div className="text-[10px] text-gray-500 mt-1">min: {minLatency}ms / max: {maxLatency}ms</div>
        </div>
        <div className="bg-gray-800 rounded-lg p-3 border border-gray-700">
          <div className="text-[10px] text-gray-500 uppercase">Open Ports</div>
          <div className="text-2xl font-bold text-purple-400 mt-1">{uniquePorts.size}</div>
          <div className="text-[10px] text-gray-500 mt-1">{allPorts.length} total instances</div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-3 gap-3">
        {/* Device Types Breakdown */}
        <div className="col-span-1 bg-gray-800 rounded-lg border border-gray-700 p-3">
          <h3 className="text-[11px] text-gray-400 uppercase font-semibold mb-3">Devices by Type</h3>
          <div className="space-y-2">
            {Object.entries(typeGroups).map(([type, typeDevices]) => {
              const color = getDeviceColor(type as DeviceType);
              const percentage = devices.length > 0 ? (typeDevices.length / devices.length) * 100 : 0;
              return (
                <div key={type} className="flex items-center gap-2">
                  <span className="text-base">{getDeviceIcon(type as DeviceType)}</span>
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-0.5">
                      <span className="text-[10px] text-gray-300 capitalize">{type.replace('_', ' ')}</span>
                      <span className="text-[10px] text-gray-400 font-mono">{typeDevices.length}</span>
                    </div>
                    <div className="h-1.5 bg-gray-700 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{ width: `${percentage}%`, backgroundColor: color }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Top Latency Devices */}
        <div className="col-span-1 bg-gray-800 rounded-lg border border-gray-700 p-3">
          <h3 className="text-[11px] text-gray-400 uppercase font-semibold mb-3">⚡ Highest Latency</h3>
          <div className="space-y-1.5">
            {topLatency.map((device, i) => (
              <div key={device.id} className="flex items-center gap-2 bg-gray-750 rounded p-1.5">
                <span className="text-[10px] text-gray-500 w-4">{i + 1}.</span>
                <span className="text-sm">{getDeviceIcon(device.type)}</span>
                <div className="flex-1 min-w-0">
                  <div className="text-[10px] text-gray-200 truncate">{device.hostname}</div>
                  <div className="text-[9px] text-gray-500 font-mono">{device.ip}</div>
                </div>
                <span className={`text-[11px] font-mono font-semibold ${
                  (device.latency || 0) > 15 ? 'text-red-400' : 
                  (device.latency || 0) > 8 ? 'text-yellow-400' : 'text-green-400'
                }`}>
                  {device.latency}ms
                </span>
              </div>
            ))}
            {topLatency.length === 0 && (
              <div className="text-center text-gray-600 text-[11px] py-4">No data yet</div>
            )}
          </div>
        </div>

        {/* Network Health */}
        <div className="col-span-1 bg-gray-800 rounded-lg border border-gray-700 p-3">
          <h3 className="text-[11px] text-gray-400 uppercase font-semibold mb-3">🏥 Network Health</h3>
          <div className="space-y-3">
            {/* Uptime gauge */}
            <div className="text-center">
              <div className="relative inline-flex items-center justify-center">
                <svg className="w-20 h-20" viewBox="0 0 36 36">
                  <path
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="#374151"
                    strokeWidth="3"
                  />
                  <path
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke={devices.length > 0 ? '#4CAF50' : '#616161'}
                    strokeWidth="3"
                    strokeDasharray={`${devices.length > 0 ? (onlineDevices / devices.length) * 100 : 0}, 100`}
                    strokeLinecap="round"
                  />
                </svg>
                <span className="absolute text-sm font-bold text-white">
                  {devices.length > 0 ? Math.round((onlineDevices / devices.length) * 100) : 0}%
                </span>
              </div>
              <div className="text-[10px] text-gray-400 mt-1">Network Uptime</div>
            </div>

            {/* Quick stats */}
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-gray-750 rounded p-2 text-center">
                <div className="text-sm font-bold text-green-400">{onlineDevices}</div>
                <div className="text-[9px] text-gray-500">Online</div>
              </div>
              <div className="bg-gray-750 rounded p-2 text-center">
                <div className="text-sm font-bold text-red-400">{offlineDevices}</div>
                <div className="text-[9px] text-gray-500">Offline</div>
              </div>
            </div>

            {/* Most common ports */}
            <div>
              <div className="text-[9px] text-gray-500 uppercase mb-1">Top Ports</div>
              <div className="flex flex-wrap gap-1">
                {Array.from(uniquePorts).slice(0, 6).map(port => (
                  <span key={port} className="px-1.5 py-0.5 bg-gray-700 rounded text-[9px] font-mono text-blue-300">
                    {port}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* IP Range Distribution */}
      <div className="mt-3 bg-gray-800 rounded-lg border border-gray-700 p-3">
        <h3 className="text-[11px] text-gray-400 uppercase font-semibold mb-3">📍 IP Address Distribution</h3>
        <div className="flex items-end gap-0.5 h-16">
          {Array.from({ length: 32 }, (_, i) => {
            const startIp = i * 8;
            const count = devices.filter(d => {
              const lastOctet = parseInt(d.ip.split('.')[3]);
              return lastOctet >= startIp && lastOctet < startIp + 8;
            }).length;
            const maxCount = Math.max(...Array.from({ length: 32 }, (_, j) => {
              const s = j * 8;
              return devices.filter(d => {
                const lo = parseInt(d.ip.split('.')[3]);
                return lo >= s && lo < s + 8;
              }).length;
            }), 1);
            const height = (count / maxCount) * 100;
            return (
              <div
                key={i}
                className="flex-1 bg-blue-500/60 rounded-t transition-all hover:bg-blue-400/80 relative group"
                style={{ height: `${Math.max(height, count > 0 ? 10 : 2)}%` }}
                title={`${startIp}-${startIp + 7}: ${count} devices`}
              >
                {count > 0 && (
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 hidden group-hover:block bg-gray-700 px-1 py-0.5 rounded text-[8px] text-white whitespace-nowrap z-10">
                    {count}
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <div className="flex justify-between mt-1">
          <span className="text-[9px] text-gray-600">.0</span>
          <span className="text-[9px] text-gray-600">.128</span>
          <span className="text-[9px] text-gray-600">.255</span>
        </div>
      </div>
    </div>
  );
}
