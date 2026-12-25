import React, { useState, useEffect, useCallback, useRef } from 'react';
import { NetworkDevice, ScanState } from './types';
import { generateNetworkDevices } from './data/networkData';
import NetworkMap from './components/NetworkMap';
import DeviceList from './components/DeviceList';
import DeviceDetails from './components/DeviceDetails';
import Toolbar from './components/Toolbar';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import ExportPanel from './components/ExportPanel';

export default function App() {
  const [devices, setDevices] = useState<NetworkDevice[]>([]);
  const [selectedDevice, setSelectedDevice] = useState<NetworkDevice | null>(null);
  const [activeView, setActiveView] = useState('both');
  const [activeSection, setActiveSection] = useState('dashboard');
  const [filter, setFilter] = useState('all');
  const [showExport, setShowExport] = useState(false);
  const [scanState, setScanState] = useState<ScanState>({
    isScanning: false,
    progress: 0,
    currentSubnet: '192.168.1.0/24',
    devicesFound: 0,
    scanTime: 0,
  });
  const [showTerminal, setShowTerminal] = useState(true);
  const [terminalLogs, setTerminalLogs] = useState<string[]>([]);
  const scanIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const addLog = useCallback((message: string) => {
    const timestamp = new Date().toLocaleTimeString('en-US', { hour12: false });
    setTerminalLogs(prev => [...prev.slice(-100), `[${timestamp}] ${message}`]);
  }, []);

  const handleStartScan = useCallback(() => {
    if (scanState.isScanning) return;

    setDevices([]);
    setSelectedDevice(null);
    setScanState({
      isScanning: true,
      progress: 0,
      currentSubnet: '192.168.1.0/24',
      devicesFound: 0,
      scanTime: 0,
    });
    setTerminalLogs([]);
    addLog('Starting network scan on 192.168.1.0/24...');
    addLog('Initializing ARP table scan...');

    const allDevices = generateNetworkDevices('192.168.1');
    let currentIndex = 0;
    let elapsed = 0;

    // Timer
    timerRef.current = setInterval(() => {
      elapsed++;
      setScanState(prev => ({ ...prev, scanTime: elapsed }));
    }, 1000);

    // Discovery simulation
    scanIntervalRef.current = setInterval(() => {
      if (currentIndex >= allDevices.length) {
        // Scan complete
        if (scanIntervalRef.current) clearInterval(scanIntervalRef.current);
        if (timerRef.current) clearInterval(timerRef.current);
        setScanState(prev => ({
          ...prev,
          isScanning: false,
          progress: 100,
          devicesFound: allDevices.length,
        }));
        addLog('Scan complete! Found ' + allDevices.length + ' devices.');
        addLog('Network mapping finished.');
        return;
      }

      const device = allDevices[currentIndex];
      setDevices(prev => [...prev, { ...device, status: 'scanning' }]);
      setScanState(prev => ({
        ...prev,
        progress: Math.round(((currentIndex + 1) / allDevices.length) * 100),
        devicesFound: currentIndex + 1,
        currentSubnet: `192.168.1.${device.ip.split('.').pop()}`,
      }));

      addLog(`Discovered: ${device.hostname} (${device.ip}) [${device.type}] - ${device.vendor}`);
      
      // Update device status to online after a brief delay
      setTimeout(() => {
        setDevices(prev => prev.map(d => 
          d.id === device.id ? { ...d, status: 'online' as const } : d
        ));
      }, 300);

      currentIndex++;
    }, 400);
  }, [scanState.isScanning, addLog]);

  const handleStopScan = useCallback(() => {
    if (scanIntervalRef.current) clearInterval(scanIntervalRef.current);
    if (timerRef.current) clearInterval(timerRef.current);
    setScanState(prev => ({ ...prev, isScanning: false }));
    addLog('Scan stopped by user.');
  }, [addLog]);

  const handleResetScan = useCallback(() => {
    if (scanIntervalRef.current) clearInterval(scanIntervalRef.current);
    if (timerRef.current) clearInterval(timerRef.current);
    setDevices([]);
    setSelectedDevice(null);
    setScanState({
      isScanning: false,
      progress: 0,
      currentSubnet: '192.168.1.0/24',
      devicesFound: 0,
      scanTime: 0,
    });
    setTerminalLogs([]);
    addLog('Scan reset. Ready for new scan.');
  }, [addLog]);

  const handleDeviceSelect = useCallback((device: NetworkDevice) => {
    setSelectedDevice(device);
    addLog(`Selected device: ${device.hostname} (${device.ip})`);
  }, [addLog]);

  const handleSectionChange = useCallback((section: string) => {
    setActiveSection(section);
    if (section === 'map') {
      setActiveView('map');
    } else if (section === 'devices') {
      setActiveView('list');
    } else if (section === 'dashboard') {
      setActiveView('dashboard');
    }
  }, []);

  useEffect(() => {
    return () => {
      if (scanIntervalRef.current) clearInterval(scanIntervalRef.current);
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  return (
    <div className="h-screen w-screen flex flex-col bg-gray-900 text-white overflow-hidden select-none">
      {/* Title Bar - WinBox Style */}
      <div className="flex items-center h-7 bg-gradient-to-r from-blue-800 to-blue-600 px-2 border-b border-blue-900">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-yellow-400 rounded-sm flex items-center justify-center">
            <span className="text-[8px] font-bold text-gray-900">N</span>
          </div>
          <span className="text-[11px] font-semibold text-white">NetScanner Pro v2.1</span>
          <span className="text-[10px] text-blue-200 ml-2">- Network Discovery & Mapping Tool</span>
        </div>
        <div className="ml-auto flex items-center gap-1">
          <button
            onClick={() => setShowTerminal(!showTerminal)}
            className="w-5 h-5 flex items-center justify-center rounded-sm hover:bg-blue-700 text-blue-200 hover:text-white transition-colors"
            title="Toggle Terminal"
          >
            <span className="text-[10px]">⌨</span>
          </button>
          <div className="w-5 h-5 flex items-center justify-center rounded-sm hover:bg-blue-700 text-blue-200">
            <span className="text-[10px]">□</span>
          </div>
          <div className="w-5 h-5 flex items-center justify-center rounded-sm hover:bg-red-600 text-blue-200 hover:text-white">
            <span className="text-[10px]">✕</span>
          </div>
        </div>
      </div>

      {/* Menu Bar */}
      <div className="flex items-center h-6 bg-gray-800 border-b border-gray-700 px-1 text-[11px]">
        <button className="px-2 py-0.5 hover:bg-gray-700 rounded text-gray-300 transition-colors">File</button>
        <button className="px-2 py-0.5 hover:bg-gray-700 rounded text-gray-300 transition-colors">Tools</button>
        <button className="px-2 py-0.5 hover:bg-gray-700 rounded text-gray-300 transition-colors">View</button>
        <button className="px-2 py-0.5 hover:bg-gray-700 rounded text-gray-300 transition-colors">Scan</button>
        <button 
          onClick={() => setShowExport(true)}
          className="px-2 py-0.5 hover:bg-gray-700 rounded text-gray-300 transition-colors"
        >
          Export
        </button>
        <button className="px-2 py-0.5 hover:bg-gray-700 rounded text-gray-300 transition-colors">Help</button>
        <div className="ml-auto text-[10px] text-gray-500 font-mono">
          {new Date().toLocaleDateString()} | Subnet: 192.168.1.0/24
        </div>
      </div>

      {/* Toolbar */}
      <Toolbar
        scanState={scanState}
        onStartScan={handleStartScan}
        onStopScan={handleStopScan}
        onResetScan={handleResetScan}
        activeView={activeView}
        onViewChange={setActiveView}
      />

      {/* Main Content with Sidebar */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <Sidebar
          devices={devices}
          isScanning={scanState.isScanning}
          activeSection={activeSection}
          onSectionChange={handleSectionChange}
          onExport={() => setShowExport(true)}
        />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Content based on active view */}
          <div className="flex-1 flex overflow-hidden">
            {/* Dashboard View */}
            {activeView === 'dashboard' && (
              <div className="flex-1">
                <Dashboard
                  devices={devices}
                  isScanning={scanState.isScanning}
                  scanTime={scanState.scanTime}
                />
              </div>
            )}

            {/* Map View */}
            {activeView === 'map' && (
              <div className="flex-1">
                <div className="h-6 bg-gray-800 border-b border-gray-700 flex items-center px-2">
                  <span className="text-[10px] text-gray-400 font-semibold">🗺️ NETWORK MAP</span>
                </div>
                <div className="h-[calc(100%-24px)]">
                  <NetworkMap
                    devices={devices}
                    onDeviceSelect={handleDeviceSelect}
                    selectedDeviceId={selectedDevice?.id || null}
                  />
                </div>
              </div>
            )}

            {/* List View */}
            {activeView === 'list' && (
              <div className="flex-1 flex">
                <div className="flex-1 border-r border-gray-700">
                  <div className="h-6 bg-gray-800 border-b border-gray-700 flex items-center px-2">
                    <span className="text-[10px] text-gray-400 font-semibold">📋 DEVICES</span>
                  </div>
                  <DeviceList
                    devices={devices}
                    onDeviceSelect={handleDeviceSelect}
                    selectedDeviceId={selectedDevice?.id || null}
                    filter={filter}
                    onFilterChange={setFilter}
                  />
                </div>
                {selectedDevice && (
                  <div className="w-72 flex flex-col">
                    <div className="h-6 bg-gray-800 border-b border-gray-700 flex items-center px-2">
                      <span className="text-[10px] text-gray-400 font-semibold">🔍 DEVICE DETAILS</span>
                      <button
                        onClick={() => setSelectedDevice(null)}
                        className="ml-auto w-4 h-4 flex items-center justify-center rounded-sm hover:bg-gray-600 text-gray-500"
                      >
                        <span className="text-[9px]">✕</span>
                      </button>
                    </div>
                    <DeviceDetails
                      device={selectedDevice}
                      onClose={() => setSelectedDevice(null)}
                    />
                  </div>
                )}
              </div>
            )}

            {/* Split View */}
            {activeView === 'both' && (
              <>
                <div className="w-1/2 flex flex-col border-r border-gray-700">
                  <div className="h-6 bg-gray-800 border-b border-gray-700 flex items-center px-2">
                    <span className="text-[10px] text-gray-400 font-semibold">📋 DEVICES</span>
                  </div>
                  <DeviceList
                    devices={devices}
                    onDeviceSelect={handleDeviceSelect}
                    selectedDeviceId={selectedDevice?.id || null}
                    filter={filter}
                    onFilterChange={setFilter}
                  />
                </div>
                <div className="w-1/2 flex flex-col">
                  <div className="h-6 bg-gray-800 border-b border-gray-700 flex items-center px-2">
                    <span className="text-[10px] text-gray-400 font-semibold">🗺️ NETWORK MAP</span>
                  </div>
                  <div className="flex-1">
                    <NetworkMap
                      devices={devices}
                      onDeviceSelect={handleDeviceSelect}
                      selectedDeviceId={selectedDevice?.id || null}
                    />
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Device Details Panel (for map and split views) */}
          {selectedDevice && (activeView === 'map' || activeView === 'both') && (
            <div className="h-48 border-t border-gray-700 flex flex-col">
              <div className="h-6 bg-gray-800 border-b border-gray-700 flex items-center px-2">
                <span className="text-[10px] text-gray-400 font-semibold">🔍 DEVICE DETAILS</span>
                <button
                  onClick={() => setSelectedDevice(null)}
                  className="ml-auto w-4 h-4 flex items-center justify-center rounded-sm hover:bg-gray-600 text-gray-500"
                >
                  <span className="text-[9px]">✕</span>
                </button>
              </div>
              <div className="flex-1 overflow-hidden">
                <DeviceDetails
                  device={selectedDevice}
                  onClose={() => setSelectedDevice(null)}
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Terminal Panel */}
      {showTerminal && (
        <div className="h-40 border-t border-gray-700 flex flex-col">
          <div className="h-6 bg-gray-800 border-b border-gray-700 flex items-center px-2">
            <span className="text-[10px] text-gray-400 font-semibold">⌨ TERMINAL</span>
            <div className="ml-auto flex gap-1">
              <button
                onClick={() => setTerminalLogs([])}
                className="px-1.5 py-0.5 text-[9px] bg-gray-700 hover:bg-gray-600 rounded text-gray-400"
              >
                Clear
              </button>
              <button
                onClick={() => setShowTerminal(false)}
                className="w-3 h-3 flex items-center justify-center rounded-sm hover:bg-gray-600 text-gray-500"
              >
                <span className="text-[8px]">✕</span>
              </button>
            </div>
          </div>
          <div className="flex-1 bg-black p-2 overflow-y-auto font-mono text-[10px] custom-scrollbar">
            {terminalLogs.length === 0 ? (
              <div className="text-gray-600">
                <span className="text-green-500">netscanner@pro:~$</span> <span className="text-gray-400">Ready. Click "Start Scan" to begin network discovery...</span>
              </div>
            ) : (
              terminalLogs.map((log, i) => (
                <div key={i} className={`${
                  log.includes('complete') || log.includes('Ready') ? 'text-green-400' :
                  log.includes('Discovered') ? 'text-blue-300' :
                  log.includes('Error') ? 'text-red-400' :
                  log.includes('stopped') ? 'text-yellow-400' :
                  'text-gray-400'
                }`}>
                  <span className="text-green-600">{'>'}</span> {log}
                </div>
              ))
            )}
            {scanState.isScanning && (
              <div className="text-green-400 animate-pulse mt-1">
                <span className="text-green-500">netscanner@pro:~$</span> Scanning {scanState.currentSubnet}... █
              </div>
            )}
          </div>
        </div>
      )}

      {/* Status Bar */}
      <div className="h-5 bg-gray-800 border-t border-gray-700 flex items-center px-2 text-[10px] text-gray-500">
        <span className="flex items-center gap-1">
          <span className={`w-1.5 h-1.5 rounded-full ${scanState.isScanning ? 'bg-yellow-400 animate-pulse' : devices.length > 0 ? 'bg-green-400' : 'bg-gray-600'}`} />
          {scanState.isScanning ? 'Scanning...' : devices.length > 0 ? 'Connected' : 'Idle'}
        </span>
        <div className="w-px h-3 bg-gray-700 mx-2" />
        <span>Interface: eth0</span>
        <div className="w-px h-3 bg-gray-700 mx-2" />
        <span>Subnet: 192.168.1.0/24</span>
        <div className="w-px h-3 bg-gray-700 mx-2" />
        <span>Devices: {devices.length}</span>
        <div className="ml-auto flex items-center gap-3">
          <span>CPU: {scanState.isScanning ? '23%' : '2%'}</span>
          <span>MEM: {Math.min(45 + devices.length * 2, 85)}%</span>
          <span>v2.1.0</span>
        </div>
      </div>

      {/* Export Panel Modal */}
      <ExportPanel
        devices={devices}
        isOpen={showExport}
        onClose={() => setShowExport(false)}
      />
    </div>
  );
}
