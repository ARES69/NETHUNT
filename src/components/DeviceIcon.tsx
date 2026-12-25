import React from 'react';
import { DeviceType } from '../types';

interface DeviceIconProps {
  type: DeviceType;
  size?: number;
  className?: string;
}

export default function DeviceIcon({ type, size = 32, className = '' }: DeviceIconProps) {
  const s = size;
  const half = s / 2;

  const icons: Record<DeviceType, React.ReactNode> = {
    router: (
      <svg width={s} height={s} viewBox="0 0 48 48" fill="none" className={className}>
        <rect x="8" y="16" width="32" height="20" rx="3" fill="#4CAF50" stroke="#2E7D32" strokeWidth="2"/>
        <circle cx="16" cy="26" r="2" fill="#fff"/>
        <circle cx="24" cy="26" r="2" fill="#fff"/>
        <circle cx="32" cy="26" r="2" fill="#fff"/>
        <line x1="24" y1="16" x2="24" y2="8" stroke="#2E7D32" strokeWidth="2"/>
        <circle cx="24" cy="7" r="3" fill="#81C784" stroke="#2E7D32" strokeWidth="1.5"/>
        <line x1="18" y1="7" x2="12" y2="4" stroke="#81C784" strokeWidth="1.5"/>
        <line x1="30" y1="7" x2="36" y2="4" stroke="#81C784" strokeWidth="1.5"/>
        <rect x="12" y="36" width="4" height="4" rx="1" fill="#2E7D32"/>
        <rect x="32" y="36" width="4" height="4" rx="1" fill="#2E7D32"/>
      </svg>
    ),
    switch: (
      <svg width={s} height={s} viewBox="0 0 48 48" fill="none" className={className}>
        <rect x="4" y="18" width="40" height="14" rx="2" fill="#2196F3" stroke="#1565C0" strokeWidth="2"/>
        <rect x="8" y="22" width="5" height="3" rx="0.5" fill="#0D47A1"/>
        <rect x="15" y="22" width="5" height="3" rx="0.5" fill="#0D47A1"/>
        <rect x="22" y="22" width="5" height="3" rx="0.5" fill="#0D47A1"/>
        <rect x="29" y="22" width="5" height="3" rx="0.5" fill="#0D47A1"/>
        <rect x="36" y="22" width="5" height="3" rx="0.5" fill="#0D47A1"/>
        <circle cx="10" cy="28" r="1" fill="#4CAF50"/>
        <circle cx="17" cy="28" r="1" fill="#4CAF50"/>
        <circle cx="24" cy="28" r="1" fill="#FFC107"/>
        <circle cx="31" cy="28" r="1" fill="#4CAF50"/>
        <circle cx="38" cy="28" r="1" fill="#4CAF50"/>
      </svg>
    ),
    computer: (
      <svg width={s} height={s} viewBox="0 0 48 48" fill="none" className={className}>
        <rect x="8" y="8" width="32" height="22" rx="2" fill="#37474F" stroke="#263238" strokeWidth="2"/>
        <rect x="11" y="11" width="26" height="16" rx="1" fill="#4FC3F7"/>
        <rect x="18" y="32" width="12" height="3" fill="#455A64"/>
        <rect x="14" y="35" width="20" height="3" rx="1" fill="#546E7A"/>
        <rect x="14" y="14" width="10" height="2" rx="0.5" fill="#fff" opacity="0.5"/>
        <rect x="14" y="18" width="16" height="1.5" rx="0.5" fill="#fff" opacity="0.3"/>
        <rect x="14" y="21" width="12" height="1.5" rx="0.5" fill="#fff" opacity="0.3"/>
      </svg>
    ),
    laptop: (
      <svg width={s} height={s} viewBox="0 0 48 48" fill="none" className={className}>
        <rect x="10" y="10" width="28" height="18" rx="2" fill="#37474F" stroke="#263238" strokeWidth="2"/>
        <rect x="13" y="13" width="22" height="12" rx="1" fill="#7E57C2"/>
        <path d="M6 30 L10 28 L38 28 L42 30 Z" fill="#455A64" stroke="#263238" strokeWidth="1.5"/>
        <rect x="20" y="30" width="8" height="1" rx="0.5" fill="#546E7A"/>
        <rect x="16" y="16" width="8" height="1.5" rx="0.5" fill="#fff" opacity="0.4"/>
        <rect x="16" y="19" width="14" height="1" rx="0.5" fill="#fff" opacity="0.3"/>
      </svg>
    ),
    smartphone: (
      <svg width={s} height={s} viewBox="0 0 48 48" fill="none" className={className}>
        <rect x="14" y="6" width="20" height="36" rx="3" fill="#37474F" stroke="#263238" strokeWidth="2"/>
        <rect x="16" y="10" width="16" height="24" rx="1" fill="#FF9800"/>
        <circle cx="24" cy="38" r="2" fill="#546E7A"/>
        <rect x="20" y="7" width="8" height="1.5" rx="0.5" fill="#546E7A"/>
        <rect x="19" y="14" width="10" height="1.5" rx="0.5" fill="#fff" opacity="0.5"/>
        <rect x="19" y="18" width="7" height="1" rx="0.5" fill="#fff" opacity="0.3"/>
        <rect x="19" y="21" width="10" height="6" rx="1" fill="#fff" opacity="0.2"/>
      </svg>
    ),
    tablet: (
      <svg width={s} height={s} viewBox="0 0 48 48" fill="none" className={className}>
        <rect x="8" y="6" width="32" height="36" rx="3" fill="#37474F" stroke="#263238" strokeWidth="2"/>
        <rect x="11" y="9" width="26" height="28" rx="1" fill="#FF5722"/>
        <circle cx="24" cy="40" r="1.5" fill="#546E7A"/>
        <rect x="14" y="13" width="12" height="2" rx="0.5" fill="#fff" opacity="0.5"/>
        <rect x="14" y="17" width="20" height="1" rx="0.5" fill="#fff" opacity="0.3"/>
        <rect x="14" y="20" width="20" height="10" rx="1" fill="#fff" opacity="0.2"/>
      </svg>
    ),
    printer: (
      <svg width={s} height={s} viewBox="0 0 48 48" fill="none" className={className}>
        <rect x="14" y="8" width="20" height="8" rx="1" fill="#78909C"/>
        <rect x="8" y="16" width="32" height="16" rx="2" fill="#607D8B" stroke="#455A64" strokeWidth="2"/>
        <rect x="12" y="32" width="24" height="8" rx="1" fill="#ECEFF1" stroke="#B0BEC5" strokeWidth="1"/>
        <circle cx="34" cy="22" r="2" fill="#4CAF50"/>
        <rect x="12" y="22" width="16" height="2" rx="0.5" fill="#455A64"/>
        <rect x="12" y="26" width="12" height="1.5" rx="0.5" fill="#455A64"/>
        <rect x="16" y="35" width="16" height="1" rx="0.5" fill="#B0BEC5"/>
        <rect x="16" y="37" width="12" height="1" rx="0.5" fill="#B0BEC5"/>
      </svg>
    ),
    server: (
      <svg width={s} height={s} viewBox="0 0 48 48" fill="none" className={className}>
        <rect x="10" y="4" width="28" height="12" rx="2" fill="#D32F2F" stroke="#B71C1C" strokeWidth="1.5"/>
        <rect x="10" y="18" width="28" height="12" rx="2" fill="#E53935" stroke="#C62828" strokeWidth="1.5"/>
        <rect x="10" y="32" width="28" height="12" rx="2" fill="#EF5350" stroke="#D32F2F" strokeWidth="1.5"/>
        <circle cx="16" cy="10" r="1.5" fill="#4CAF50"/>
        <circle cx="16" cy="24" r="1.5" fill="#4CAF50"/>
        <circle cx="16" cy="38" r="1.5" fill="#FFC107"/>
        <rect x="22" y="8" width="12" height="2" rx="0.5" fill="#B71C1C"/>
        <rect x="22" y="22" width="12" height="2" rx="0.5" fill="#C62828"/>
        <rect x="22" y="36" width="12" height="2" rx="0.5" fill="#D32F2F"/>
      </svg>
    ),
    nas: (
      <svg width={s} height={s} viewBox="0 0 48 48" fill="none" className={className}>
        <rect x="10" y="8" width="28" height="32" rx="3" fill="#795548" stroke="#5D4037" strokeWidth="2"/>
        <rect x="14" y="12" width="20" height="8" rx="1" fill="#5D4037"/>
        <rect x="14" y="22" width="20" height="8" rx="1" fill="#5D4037"/>
        <rect x="14" y="32" width="20" height="5" rx="1" fill="#5D4037"/>
        <circle cx="18" cy="16" r="1" fill="#4CAF50"/>
        <circle cx="18" cy="26" r="1" fill="#4CAF50"/>
        <circle cx="18" cy="34.5" r="1" fill="#FFC107"/>
        <rect x="24" y="14" width="6" height="3" rx="0.5" fill="#4E342E"/>
        <rect x="24" y="24" width="6" height="3" rx="0.5" fill="#4E342E"/>
      </svg>
    ),
    camera: (
      <svg width={s} height={s} viewBox="0 0 48 48" fill="none" className={className}>
        <rect x="8" y="14" width="24" height="18" rx="3" fill="#E91E63" stroke="#AD1457" strokeWidth="2"/>
        <circle cx="20" cy="23" r="6" fill="#AD1457" stroke="#880E4F" strokeWidth="1.5"/>
        <circle cx="20" cy="23" r="3" fill="#F48FB1"/>
        <circle cx="20" cy="23" r="1" fill="#fff"/>
        <rect x="32" y="18" width="8" height="10" rx="1" fill="#C2185B"/>
        <circle cx="10" cy="17" r="1" fill="#4CAF50"/>
        <rect x="14" y="32" width="4" height="6" rx="1" fill="#AD1457"/>
      </svg>
    ),
    iot: (
      <svg width={s} height={s} viewBox="0 0 48 48" fill="none" className={className}>
        <circle cx="24" cy="24" r="14" fill="#00BCD4" stroke="#00838F" strokeWidth="2"/>
        <circle cx="24" cy="24" r="8" fill="#00838F"/>
        <circle cx="24" cy="24" r="3" fill="#B2EBF2"/>
        <path d="M12 12 Q8 8 12 4" stroke="#4DD0E1" strokeWidth="1.5" fill="none"/>
        <path d="M36 12 Q40 8 36 4" stroke="#4DD0E1" strokeWidth="1.5" fill="none"/>
        <path d="M12 36 Q8 40 12 44" stroke="#4DD0E1" strokeWidth="1.5" fill="none"/>
        <path d="M36 36 Q40 40 36 44" stroke="#4DD0E1" strokeWidth="1.5" fill="none"/>
      </svg>
    ),
    access_point: (
      <svg width={s} height={s} viewBox="0 0 48 48" fill="none" className={className}>
        <ellipse cx="24" cy="30" rx="14" ry="6" fill="#8BC34A" stroke="#558B2F" strokeWidth="2"/>
        <rect x="22" y="14" width="4" height="16" rx="1" fill="#689F38"/>
        <path d="M16 10 Q24 2 32 10" stroke="#AED581" strokeWidth="2" fill="none"/>
        <path d="M12 14 Q24 4 36 14" stroke="#C5E1A5" strokeWidth="1.5" fill="none" opacity="0.7"/>
        <path d="M8 18 Q24 6 40 18" stroke="#DCEDC8" strokeWidth="1" fill="none" opacity="0.5"/>
        <circle cx="24" cy="12" r="2" fill="#DCEDC8"/>
      </svg>
    ),
    firewall: (
      <svg width={s} height={s} viewBox="0 0 48 48" fill="none" className={className}>
        <path d="M24 4 L40 12 L40 28 Q40 40 24 44 Q8 40 8 28 L8 12 Z" fill="#FF1744" stroke="#D50000" strokeWidth="2"/>
        <path d="M24 8 L36 14 L36 28 Q36 37 24 40 Q12 37 12 28 L12 14 Z" fill="#D50000"/>
        <rect x="18" y="18" width="12" height="14" rx="1" fill="#FF5252"/>
        <rect x="22" y="24" width="4" height="8" rx="0.5" fill="#FFCDD2"/>
        <circle cx="24" cy="20" r="2" fill="#FFCDD2"/>
        <path d="M16 16 L20 20" stroke="#FF8A80" strokeWidth="1.5"/>
        <path d="M32 16 L28 20" stroke="#FF8A80" strokeWidth="1.5"/>
      </svg>
    ),
    unknown: (
      <svg width={s} height={s} viewBox="0 0 48 48" fill="none" className={className}>
        <circle cx="24" cy="24" r="16" fill="#616161" stroke="#424242" strokeWidth="2"/>
        <text x="24" y="30" textAnchor="middle" fill="#fff" fontSize="18" fontWeight="bold">?</text>
      </svg>
    ),
  };

  return <>{icons[type]}</>;
}
