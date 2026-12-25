import React from 'react';
import { NetworkDevice } from '../types';

interface SidebarProps {
  devices: NetworkDevice[];
  isScanning: boolean;
  activeSection: string;
  onSectionChange: (section: string) => void;
  onExport: () => void;
}

export default function Sidebar({ devices, isScanning, activeSection, onSectionChange, onExport }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', icon: '📊', label: 'Dashboard', shortcut: 'Ctrl+D' },
    { id: 'map', icon: '🗺️', label: 'Network Map', shortcut: 'Ctrl+M' },
    { id: 'devices', icon: '📋', label: 'Devices', shortcut: 'Ctrl+L' },
    { id: 'interfaces', icon: '🔌', label: 'Interfaces', shortcut: 'Ctrl+I' },
    { id: 'firewall', icon: '🛡️', label: 'Firewall', shortcut: 'Ctrl+F' },
    { id: 'routes', icon: '🛤️', label: 'Routes', shortcut: 'Ctrl+R' },
    { id: 'dhcp', icon: '📡', label: 'DHCP', shortcut: 'Ctrl+H' },
    { id: 'dns', icon: '🌐', label: 'DNS', shortcut: 'Ctrl+N' },
    { id: 'logs', icon: '📜', label: 'Logs', shortcut: 'Ctrl+G' },
    { id: 'export', icon: '📤', label: 'Export Map', shortcut: 'Ctrl+E' },
  ];

  // Stats
  const typeStats = devices.reduce((acc, d) => {
    acc[d.type] = (acc[d.type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const onlineDevices = devices.filter(d => d.status === 'online').length;
  const avgLatency = devices.length > 0 
    ? Math.round(devices.reduce((sum, d) => sum + (d.latency || 0), 0) / devices.length)
    : 0;

  return (
    <div className="w-52 bg-gray-850 border-r border-gray-700 flex flex-col h-full overflow-hidden">
      {/* WinBox-style header */}
      <div className="h-7 bg-gradient-to-r from-blue-900 to-blue-700 flex items-center px-2 border-b border-blue-800">
        <span className="text-[10px] font-semibold text-blue-100">📂 MENU</span>
      </div>

      {/* Menu Items */}
      <div className="flex-1 overflow-y-auto custom-scrollbar">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => {
              if (item.id === 'export') {
                onExport();
              } else {
                onSectionChange(item.id);
              }
            }}
            className={`w-full flex items-center gap-2 px-3 py-1.5 text-[11px] transition-all border-l-2 ${
              activeSection === item.id
                ? 'bg-blue-900/40 border-l-blue-400 text-blue-200'
                : 'border-l-transparent text-gray-400 hover:bg-gray-700/50 hover:text-gray-200'
            }`}
            title={item.shortcut}
          >
            <span className="text-sm">{item.icon}</span>
            <span className="flex-1 text-left">{item.label}</span>
            {item.id === 'export' && (
              <span className="text-[9px] text-gray-600">⬆</span>
            )}
          </button>
        ))}
      </div>

      {/* Network Stats */}
      <div className="border-t border-gray-700 p-2">
        <div className="text-[10px] text-gray-500 uppercase font-semibold mb-1.5">Network Stats</div>
        
        <div className="space-y-1.5">
          <div className="flex justify-between items-center">
            <span className="text-[10px] text-gray-400">Total Devices</span>
            <span className="text-[11px] font-mono text-white font-semibold">{devices.length}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-[10px] text-gray-400">Online</span>
            <span className="text-[11px] font-mono text-green-400">{onlineDevices}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-[10px] text-gray-400">Avg Latency</span>
            <span className="text-[11px] font-mono text-blue-300">{avgLatency}ms</span>
          </div>

          {/* Device type breakdown */}
          <div className="mt-2 pt-2 border-t border-gray-700/50">
            <div className="text-[9px] text-gray-500 uppercase mb-1">By Type</div>
            <div className="grid grid-cols-2 gap-x-2 gap-y-0.5">
              {Object.entries(typeStats).slice(0, 8).map(([type, count]) => (
                <div key={type} className="flex justify-between">
                  <span className="text-[9px] text-gray-500 truncate">{type}</span>
                  <span className="text-[9px] text-gray-300 font-mono">{count}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Scan indicator */}
          {isScanning && (
            <div className="mt-2 pt-2 border-t border-gray-700/50">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
                <span className="text-[10px] text-yellow-400">Scanning...</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
