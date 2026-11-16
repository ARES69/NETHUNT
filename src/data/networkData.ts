import { NetworkDevice, DeviceType } from '../types';

const vendors: Record<DeviceType, string[]> = {
  router: ['MikroTik', 'Cisco', 'TP-Link', 'ASUS', 'Netgear', 'Linksys'],
  switch: ['Cisco', 'Netgear', 'TP-Link', 'D-Link', 'Ubiquiti', 'HP'],
  computer: ['Dell', 'HP', 'Lenovo', 'ASUS', 'Acer', 'Custom Build'],
  laptop: ['MacBook', 'Dell', 'Lenovo', 'HP', 'ASUS', 'ThinkPad'],
  smartphone: ['iPhone', 'Samsung Galaxy', 'Google Pixel', 'Xiaomi', 'OnePlus', 'Huawei'],
  tablet: ['iPad', 'Samsung Tab', 'Lenovo Tab', 'Microsoft Surface'],
  printer: ['HP LaserJet', 'Canon', 'Epson', 'Brother', 'Samsung'],
  server: ['Dell PowerEdge', 'HP ProLiant', 'Lenovo ThinkSystem', 'Supermicro'],
  nas: ['Synology', 'QNAP', 'Western Digital', 'Asustor'],
  camera: ['Hikvision', 'Dahua', 'Axis', 'Reolink', 'Unifi'],
  iot: ['Philips Hue', 'Sonos', 'Ring', 'Nest', 'Amazon Echo'],
  access_point: ['Ubiquiti', 'Cisco', 'Aruba', 'MikroTik', 'TP-Link'],
  firewall: ['Fortinet', 'Palo Alto', 'pfSense', 'Sophos', 'MikroTik'],
  unknown: ['Unknown Device'],
};

const hostnames: Record<DeviceType, string[]> = {
  router: ['gateway', 'core-router', 'edge-router', 'main-router'],
  switch: ['switch-floor1', 'switch-floor2', 'core-switch', 'access-switch'],
  computer: ['workstation-01', 'workstation-02', 'desktop-hr', 'desktop-finance'],
  laptop: ['laptop-ceo', 'laptop-dev-01', 'laptop-sales', 'macbook-design'],
  smartphone: ['iphone-john', 'galaxy-maria', 'pixel-alex', 'phone-guest-01'],
  tablet: ['ipad-meeting', 'tab-reception', 'surface-conf'],
  printer: ['printer-office', 'printer-floor1', 'printer-color', 'mfd-reception'],
  server: ['web-server', 'db-server', 'file-server', 'mail-server'],
  nas: ['nas-backup', 'nas-media', 'nas-storage-01'],
  camera: ['cam-entrance', 'cam-parking', 'cam-office', 'cam-warehouse'],
  iot: ['thermostat-office', 'speaker-meeting', 'light-lobby', 'sensor-server-room'],
  access_point: ['ap-floor1', 'ap-floor2', 'ap-meeting-room', 'ap-lobby'],
  firewall: ['fw-main', 'firewall-edge', 'fw-perimeter'],
  unknown: ['unknown-device'],
};

function randomMac(): string {
  const hex = '0123456789ABCDEF';
  let mac = '';
  for (let i = 0; i < 6; i++) {
    if (i > 0) mac += ':';
    mac += hex[Math.floor(Math.random() * 16)] + hex[Math.floor(Math.random() * 16)];
  }
  return mac;
}

function randomIp(subnet: string, host: number): string {
  return `${subnet}.${host}`;
}

function randomVendor(type: DeviceType): string {
  const list = vendors[type];
  return list[Math.floor(Math.random() * list.length)];
}

function randomHostname(type: DeviceType): string {
  const list = hostnames[type];
  return list[Math.floor(Math.random() * list.length)];
}

export function generateNetworkDevices(subnet: string = '192.168.1'): NetworkDevice[] {
  const devices: NetworkDevice[] = [];
  let id = 1;

  // Router/Gateway
  devices.push({
    id: `dev-${id++}`,
    ip: randomIp(subnet, 1),
    mac: randomMac(),
    hostname: 'gateway',
    type: 'router',
    vendor: 'MikroTik',
    status: 'online',
    latency: 1,
    ports: [80, 443, 22, 8291],
    connectedTo: [],
    position: { x: 0, y: 0 },
  });

  // Firewall
  devices.push({
    id: `dev-${id++}`,
    ip: randomIp(subnet, 2),
    mac: randomMac(),
    hostname: 'fw-main',
    type: 'firewall',
    vendor: 'MikroTik',
    status: 'online',
    latency: 2,
    ports: [80, 443, 22, 8291],
    connectedTo: ['dev-1'],
    position: { x: -200, y: -100 },
  });

  // Core Switch
  devices.push({
    id: `dev-${id++}`,
    ip: randomIp(subnet, 3),
    mac: randomMac(),
    hostname: 'core-switch',
    type: 'switch',
    vendor: 'Cisco',
    status: 'online',
    latency: 1,
    ports: [22, 161, 443],
    connectedTo: ['dev-1'],
    position: { x: 0, y: 150 },
  });

  // Access Points
  const apCount = 3;
  for (let i = 0; i < apCount; i++) {
    const devId = `dev-${id++}`;
    devices.push({
      id: devId,
      ip: randomIp(subnet, 10 + i),
      mac: randomMac(),
      hostname: `ap-floor${i + 1}`,
      type: 'access_point',
      vendor: randomVendor('access_point'),
      status: 'online',
      latency: Math.floor(Math.random() * 5) + 2,
      ports: [80, 443, 22],
      connectedTo: ['dev-3'],
      position: { x: -300 + i * 150, y: 300 },
    });
  }

  // Switches
  const switchCount = 2;
  for (let i = 0; i < switchCount; i++) {
    const devId = `dev-${id++}`;
    devices.push({
      id: devId,
      ip: randomIp(subnet, 20 + i),
      mac: randomMac(),
      hostname: `switch-floor${i + 1}`,
      type: 'switch',
      vendor: randomVendor('switch'),
      status: 'online',
      latency: Math.floor(Math.random() * 3) + 1,
      ports: [22, 161, 443],
      connectedTo: ['dev-3'],
      position: { x: 250 + i * 150, y: 300 },
    });
  }

  // Server
  devices.push({
    id: `dev-${id++}`,
    ip: randomIp(subnet, 50),
    mac: randomMac(),
    hostname: 'web-server',
    type: 'server',
    vendor: 'Dell PowerEdge',
    status: 'online',
    latency: 1,
    ports: [80, 443, 22, 3306, 5432],
    connectedTo: ['dev-3'],
    position: { x: -400, y: 450 },
  });

  // NAS
  devices.push({
    id: `dev-${id++}`,
    ip: randomIp(subnet, 51),
    mac: randomMac(),
    hostname: 'nas-backup',
    type: 'nas',
    vendor: 'Synology',
    status: 'online',
    latency: 2,
    ports: [5000, 5001, 22, 445],
    connectedTo: ['dev-3'],
    position: { x: -250, y: 450 },
  });

  // Computers
  const computerCount = 4;
  for (let i = 0; i < computerCount; i++) {
    const devId = `dev-${id++}`;
    devices.push({
      id: devId,
      ip: randomIp(subnet, 100 + i),
      mac: randomMac(),
      hostname: `workstation-${String(i + 1).padStart(2, '0')}`,
      type: 'computer',
      vendor: randomVendor('computer'),
      status: 'online',
      latency: Math.floor(Math.random() * 10) + 2,
      ports: [445, 139, 3389],
      connectedTo: ['dev-6', 'dev-7'],
      position: { x: 200 + i * 120, y: 450 },
    });
  }

  // Laptops
  const laptopCount = 3;
  for (let i = 0; i < laptopCount; i++) {
    const devId = `dev-${id++}`;
    devices.push({
      id: devId,
      ip: randomIp(subnet, 110 + i),
      mac: randomMac(),
      hostname: `laptop-${['ceo', 'dev-01', 'sales'][i]}`,
      type: 'laptop',
      vendor: randomVendor('laptop'),
      status: 'online',
      latency: Math.floor(Math.random() * 15) + 3,
      ports: [445, 139],
      connectedTo: ['dev-4', 'dev-5', 'dev-6'],
      position: { x: -350 + i * 100, y: 550 },
    });
  }

  // Smartphones
  const phoneCount = 4;
  for (let i = 0; i < phoneCount; i++) {
    const devId = `dev-${id++}`;
    devices.push({
      id: devId,
      ip: randomIp(subnet, 120 + i),
      mac: randomMac(),
      hostname: randomHostname('smartphone'),
      type: 'smartphone',
      vendor: randomVendor('smartphone'),
      status: 'online',
      latency: Math.floor(Math.random() * 20) + 5,
      ports: [],
      connectedTo: ['dev-4', 'dev-5', 'dev-6'],
      position: { x: -200 + i * 80, y: 650 },
    });
  }

  // Printers
  const printerCount = 2;
  for (let i = 0; i < printerCount; i++) {
    const devId = `dev-${id++}`;
    devices.push({
      id: devId,
      ip: randomIp(subnet, 150 + i),
      mac: randomMac(),
      hostname: `printer-${['office', 'floor1'][i]}`,
      type: 'printer',
      vendor: randomVendor('printer'),
      status: 'online',
      latency: Math.floor(Math.random() * 10) + 3,
      ports: [80, 443, 9100],
      connectedTo: ['dev-6'],
      position: { x: 350 + i * 100, y: 550 },
    });
  }

  // IP Cameras
  const cameraCount = 3;
  for (let i = 0; i < cameraCount; i++) {
    const devId = `dev-${id++}`;
    devices.push({
      id: devId,
      ip: randomIp(subnet, 200 + i),
      mac: randomMac(),
      hostname: `cam-${['entrance', 'parking', 'office'][i]}`,
      type: 'camera',
      vendor: randomVendor('camera'),
      status: 'online',
      latency: Math.floor(Math.random() * 8) + 2,
      ports: [80, 443, 554, 8000],
      connectedTo: ['dev-7'],
      position: { x: 400 + i * 80, y: 650 },
    });
  }

  // IoT Devices
  const iotCount = 3;
  for (let i = 0; i < iotCount; i++) {
    const devId = `dev-${id++}`;
    devices.push({
      id: devId,
      ip: randomIp(subnet, 210 + i),
      mac: randomMac(),
      hostname: randomHostname('iot'),
      type: 'iot',
      vendor: randomVendor('iot'),
      status: 'online',
      latency: Math.floor(Math.random() * 25) + 5,
      ports: [80, 443],
      connectedTo: ['dev-4', 'dev-5'],
      position: { x: -100 + i * 100, y: 750 },
    });
  }

  // Tablet
  devices.push({
    id: `dev-${id++}`,
    ip: randomIp(subnet, 130),
    mac: randomMac(),
    hostname: 'ipad-meeting',
    type: 'tablet',
    vendor: 'iPad',
    status: 'online',
    latency: 8,
    ports: [],
    connectedTo: ['dev-5'],
    position: { x: 100, y: 750 },
  });

  return devices;
}

export function getDeviceIcon(type: DeviceType): string {
  const icons: Record<DeviceType, string> = {
    router: '🌐',
    switch: '🔀',
    computer: '🖥️',
    laptop: '💻',
    smartphone: '📱',
    tablet: '📟',
    printer: '🖨️',
    server: '🖧',
    nas: '💾',
    camera: '📷',
    iot: '🏠',
    access_point: '📡',
    firewall: '🛡️',
    unknown: '❓',
  };
  return icons[type];
}

export function getDeviceColor(type: DeviceType): string {
  const colors: Record<DeviceType, string> = {
    router: '#4CAF50',
    switch: '#2196F3',
    computer: '#9C27B0',
    laptop: '#673AB7',
    smartphone: '#FF9800',
    tablet: '#FF5722',
    printer: '#607D8B',
    server: '#F44336',
    nas: '#795548',
    camera: '#E91E63',
    iot: '#00BCD4',
    access_point: '#8BC34A',
    firewall: '#FF1744',
    unknown: '#9E9E9E',
  };
  return colors[type];
}
