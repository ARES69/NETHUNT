import React from 'react';
import { NetworkDevice } from '../types';
import { getDeviceIcon } from '../data/networkData';

interface DeviceListProps {
  devices: NetworkDevice[];
  onDeviceSelect: (device: NetworkDevice) => void;
  selectedDeviceId: string | null;
  filter: string;
  onFilterChange: (filter: string) => void;
}

export default function DeviceList({ devices, onDeviceSelect, selectedDeviceId, filter, onFilterChange }: DeviceListProps) {
  const filteredDevices = filter === 'all' 
    ? devices 
    : devices.filter(d => d.type === filter);

  const deviceTypes: { value: string; label: string; icon: string }[] = [
    { value: 'all', label: 'All Devices', icon: '📋' },
    { value: 'router', label: 'Routers', icon: '🌐' },
    { value: 'switch', label: 'Switches', icon: '🔀' },
    { value: 'computer', label: 'Computers', icon: '🖥️' },
    { value: 'laptop', label: 'Laptops', icon: '💻' },
    { value: 'smartphone', label: 'Phones', icon: '📱' },
    { value: 'tablet', label: 'Tablets', icon: '📟' },
    { value: 'printer', label: 'Printers', icon: '🖨️' },
    { value: 'server', label: 'Servers', icon: '🖧' },
    { value: 'nas', label: 'NAS', icon: '💾' },
    { value: 'camera', label: 'Cameras', icon: '📷' },
    { value: 'iot', label: 'IoT', icon: '🏠' },
    { value: 'access_point', label: 'AP', icon: '📡' },
    { value: 'firewall', label: 'Firewall', icon: '🛡️' },
  ];

  return (
    <div className="flex flex-col h-full bg-gray-850">
      {/* Filter tabs */}
      <div className="flex flex-wrap gap-1 p-2 border-b border-gray-700">
        {deviceTypes.map((dt) => (
          <button
            key={dt.value}
            onClick={() => onFilterChange(dt.value)}
            className={`px-2 py-1 text-[10px] rounded transition-all ${
              filter === dt.value
                ? 'bg-blue-600 text-white'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
            title={dt.label}
          >
            {dt.icon} {dt.label}
          </button>
        ))}
      </div>

      {/* Device count */}
      <div className="px-3 py-1.5 text-[11px] text-gray-400 border-b border-gray-700 flex justify-between">
        <span>Devices: {filteredDevices.length}</span>
        <span className="text-green-400">Online: {filteredDevices.filter(d => d.status === 'online').length}</span>
      </div>

      {/* Device list */}
      <div className="flex-1 overflow-y-auto custom-scrollbar">
        <table className="w-full text-[11px]">
          <thead className="sticky top-0 bg-gray-800">
            <tr className="text-gray-400 border-b border-gray-700">
              <th className="text-left px-2 py-1.5 font-medium">Type</th>
              <th className="text-left px-2 py-1.5 font-medium">Hostname</th>
              <th className="text-left px-2 py-1.5 font-medium">IP Address</th>
              <th className="text-left px-2 py-1.5 font-medium">MAC</th>
              <th className="text-left px-2 py-1.5 font-medium">Status</th>
              <th className="text-left px-2 py-1.5 font-medium">Ping</th>
            </tr>
          </thead>
          <tbody>
            {filteredDevices.map((device) => (
              <tr
                key={device.id}
                onClick={() => onDeviceSelect(device)}
                className={`cursor-pointer border-b border-gray-700/50 transition-colors ${
                  selectedDeviceId === device.id
                    ? 'bg-blue-900/40 border-l-2 border-l-blue-400'
                    : 'hover:bg-gray-700/50'
                }`}
              >
                <td className="px-2 py-1.5">
                  <span className="text-base" title={device.type}>{getDeviceIcon(device.type)}</span>
                </td>
                <td className="px-2 py-1.5 text-gray-200 font-mono">{device.hostname}</td>
                <td className="px-2 py-1.5 text-blue-300 font-mono">{device.ip}</td>
                <td className="px-2 py-1.5 text-gray-400 font-mono text-[10px]">{device.mac}</td>
                <td className="px-2 py-1.5">
                  <span className={`inline-flex items-center gap-1 ${
                    device.status === 'online' ? 'text-green-400' : 'text-red-400'
                  }`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${
                      device.status === 'online' ? 'bg-green-400' : 'bg-red-400'
                    }`} />
                    {device.status}
                  </span>
                </td>
                <td className="px-2 py-1.5 text-gray-400 font-mono">
                  {device.latency ? `${device.latency}ms` : '-'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
