import React from 'react';
import { ScanState } from '../types';

interface ToolbarProps {
  scanState: ScanState;
  onStartScan: () => void;
  onStopScan: () => void;
  onResetScan: () => void;
  activeView: string;
  onViewChange: (view: string) => void;
}

export default function Toolbar({ scanState, onStartScan, onStopScan, onResetScan, activeView, onViewChange }: ToolbarProps) {
  return (
    <div className="flex items-center h-full bg-gray-800 border-b border-gray-700 px-2 gap-1">
      {/* Logo */}
      <div className="flex items-center gap-2 px-3 py-1 mr-2">
        <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center">
          <span className="text-white text-xs font-bold">N</span>
        </div>
        <span className="text-sm font-bold text-white hidden sm:inline">NetScanner</span>
      </div>

      {/* Separator */}
      <div className="w-px h-6 bg-gray-600 mx-1" />

      {/* Scan Controls */}
      <button
        onClick={scanState.isScanning ? onStopScan : onStartScan}
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-[11px] font-medium transition-all ${
          scanState.isScanning
            ? 'bg-red-600 hover:bg-red-700 text-white'
            : 'bg-green-600 hover:bg-green-700 text-white'
        }`}
      >
        {scanState.isScanning ? (
          <>
            <span className="animate-spin">⏹</span> Stop Scan
          </>
        ) : (
          <>
            <span>▶</span> Start Scan
          </>
        )}
      </button>

      <button
        onClick={onResetScan}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded text-[11px] font-medium bg-gray-700 hover:bg-gray-600 text-gray-300 transition-all"
      >
        🔄 Reset
      </button>

      {/* Separator */}
      <div className="w-px h-6 bg-gray-600 mx-1" />

      {/* View Switcher */}
      <div className="flex items-center gap-0.5 bg-gray-700 rounded p-0.5">
        <button
          onClick={() => onViewChange('map')}
          className={`px-3 py-1 rounded text-[11px] transition-all ${
            activeView === 'map' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'
          }`}
        >
          🗺️ Network Map
        </button>
        <button
          onClick={() => onViewChange('list')}
          className={`px-3 py-1 rounded text-[11px] transition-all ${
            activeView === 'list' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'
          }`}
        >
          📋 Device List
        </button>
        <button
          onClick={() => onViewChange('both')}
          className={`px-3 py-1 rounded text-[11px] transition-all ${
            activeView === 'both' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'
          }`}
        >
          ⬜ Split View
        </button>
      </div>

      {/* Separator */}
      <div className="w-px h-6 bg-gray-600 mx-1" />

      {/* Scan Progress */}
      {scanState.isScanning && (
        <div className="flex items-center gap-2 ml-auto">
          <div className="w-32 h-2 bg-gray-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-500 transition-all duration-300 rounded-full"
              style={{ width: `${scanState.progress}%` }}
            />
          </div>
          <span className="text-[10px] text-gray-400 font-mono">
            {scanState.progress}% • {scanState.devicesFound} found
          </span>
        </div>
      )}

      {/* Stats */}
      {!scanState.isScanning && scanState.devicesFound > 0 && (
        <div className="flex items-center gap-3 ml-auto text-[10px] text-gray-400">
          <span>🖥️ {scanState.devicesFound} devices</span>
          <span>⏱️ {scanState.scanTime}s</span>
          <span>📡 {scanState.currentSubnet}</span>
        </div>
      )}
    </div>
  );
}
