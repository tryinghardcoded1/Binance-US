import React, { useState } from 'react';

interface CryptoIconProps {
  symbol: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const CRYPTO_ICON_URLS: Record<string, string> = {
  BTC: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Bitcoin.svg/1280px-Bitcoin.svg.png?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=thumbnail',
  BNB: 'https://upload.wikimedia.org/wikipedia/commons/9/9a/Binance-BNB-Icon-Logo.wine.svg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
  USDT: 'https://cdn-icons-png.flaticon.com/512/14446/14446125.png',
  ETH: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhqWWoC5mhJhNMfG-uCcwmTEUsmevM7epTSdnGNIVR7bXwfdI9IrwiNVg&s=10',
};

const FALLBACK_COLORS: Record<string, string> = {
  BTC: 'bg-[#F7931A] text-white',
  BNB: 'bg-[#F3BA2F] text-[#181A20]',
  USDT: 'bg-[#26A17B] text-white',
  ETH: 'bg-[#627EEA] text-white',
  DOGE: 'bg-[#C2A633] text-white',
  SOL: 'bg-[#14F195] text-[#181A20]',
  XRP: 'bg-[#23292F] text-white',
  ADA: 'bg-[#0033AD] text-white',
};

const SIZE_CLASSES: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'w-6 h-6 text-[10px]',
  md: 'w-9 h-9 text-xs',
  lg: 'w-10 h-10 text-sm',
};

const CryptoIcon: React.FC<CryptoIconProps> = ({ symbol, size = 'md', className = '' }) => {
  const [imgError, setImgError] = useState(false);
  const upperSymbol = symbol.toUpperCase();
  const iconUrl = CRYPTO_ICON_URLS[upperSymbol];
  const sizeClass = SIZE_CLASSES[size];
  const fallbackStyle = FALLBACK_COLORS[upperSymbol] || 'bg-[#2B3139] text-white';

  if (iconUrl && !imgError) {
    return (
      <div className={`${sizeClass} rounded-full overflow-hidden flex items-center justify-center shrink-0 bg-[#1E2329] ${className}`}>
        <img
          src={iconUrl}
          alt={`${upperSymbol} icon`}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  if (upperSymbol === 'DOGE') {
    return (
      <div className={`${sizeClass} rounded-full overflow-hidden flex items-center justify-center shrink-0 bg-[#E1B303] text-white font-bold ${className}`}>
        <span>Ð</span>
      </div>
    );
  }

  return (
    <div className={`${sizeClass} rounded-full flex items-center justify-center shrink-0 font-bold ${fallbackStyle} ${className}`}>
      {upperSymbol.slice(0, 1)}
    </div>
  );
};

export default CryptoIcon;
