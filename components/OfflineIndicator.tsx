import React from 'react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div className="fixed bottom-4 left-4 z-[90] flex items-center gap-2 rounded-lg bg-[#1E2329] border border-[#FCD535]/50 px-3.5 py-2 text-xs font-medium text-[#EAECEF] shadow-xl">
      <WifiOff size={14} className="text-[#FCD535]" />
      <span>Offline Mode — Cached data is being used.</span>
    </div>
  );
};
