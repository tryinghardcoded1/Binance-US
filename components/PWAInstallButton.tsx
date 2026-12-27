import React, { useState } from 'react';
import { Download, Smartphone, Share, PlusSquare, Monitor, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'header' | 'banner' | 'subtle';
  className?: string;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  variant = 'header',
  className = '',
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuideModal, setShowGuideModal] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      await install();
      return;
    }
    setShowGuideModal(true);
  };

  const buttonClasses =
    variant === 'banner'
      ? 'flex items-center justify-center gap-2 rounded-lg bg-[#FCD535] hover:bg-[#F0B90B] px-4 py-2 text-xs sm:text-sm font-bold text-[#181A20] transition-colors whitespace-nowrap shrink-0 cursor-pointer'
      : variant === 'subtle'
      ? 'flex items-center gap-1.5 rounded-lg border border-[#2B3139] bg-[#1E2329] hover:bg-[#2B3139] px-3 py-1.5 text-xs font-medium text-[#EAECEF] transition-colors whitespace-nowrap shrink-0 cursor-pointer'
      : 'flex items-center gap-1.5 rounded border border-[#2B3139] bg-[#1E2329] hover:border-[#FCD535] hover:text-[#FCD535] px-3 py-1.5 text-xs font-medium text-[#EAECEF] transition-colors whitespace-nowrap shrink-0 cursor-pointer';

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className={`${buttonClasses} ${className}`}
        title="Install App on your device"
      >
        <Download size={14} />
        <span>Install App</span>
      </button>

      {showGuideModal && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 animate-fade-in"
          onClick={() => setShowGuideModal(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="w-full max-w-sm rounded-2xl bg-[#1E2329] border border-[#2B3139] p-6 shadow-2xl text-left relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowGuideModal(false)}
              aria-label="Close install instructions"
              className="absolute top-4 right-4 text-[#848E9C] hover:text-white cursor-pointer"
            >
              <X size={18} />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#FCD535]/15 flex items-center justify-center text-[#FCD535]">
                <Smartphone size={20} />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">
                  {isIOS ? 'Install on iPhone / iPad' : 'Install Binance App'}
                </h3>
                <p className="text-xs text-[#848E9C]">Add to your home screen or desktop</p>
              </div>
            </div>

            {isIOS ? (
              <div className="space-y-3 text-sm text-[#EAECEF] bg-[#181A20] border border-[#2B3139] rounded-xl p-4 mb-5">
                <div className="flex items-start gap-2.5">
                  <Share size={16} className="text-[#FCD535] mt-0.5 shrink-0" />
                  <span>
                    1. Tap the <strong>Share</strong> button in Safari&apos;s toolbar.
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <PlusSquare size={16} className="text-[#FCD535] mt-0.5 shrink-0" />
                  <span>
                    2. Scroll down and tap <strong>Add to Home Screen</strong>.
                  </span>
                </div>
              </div>
            ) : (
              <div className="space-y-3 text-xs text-[#EAECEF] bg-[#181A20] border border-[#2B3139] rounded-xl p-4 mb-5 leading-relaxed">
                <div className="flex items-start gap-2.5">
                  <Monitor size={16} className="text-[#FCD535] mt-0.5 shrink-0" />
                  <div>
                    <strong className="text-white block">Desktop (Chrome / Edge):</strong>
                    Click the <strong>Install</strong> icon in the browser address bar or browser menu &rarr; <strong>Install Binance</strong>.
                  </div>
                </div>
                <div className="flex items-start gap-2.5 pt-2 border-t border-[#2B3139]">
                  <Smartphone size={16} className="text-[#FCD535] mt-0.5 shrink-0" />
                  <div>
                    <strong className="text-white block">Android / iOS:</strong>
                    Open browser menu &rarr; <strong>Add to Home screen</strong> (or <strong>Share &rarr; Add to Home Screen</strong> on iOS Safari).
                  </div>
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => setShowGuideModal(false)}
              className="w-full rounded-lg bg-[#FCD535] hover:bg-[#F0B90B] py-2.5 text-sm font-bold text-[#181A20] transition-colors cursor-pointer"
            >
              Got It
            </button>
          </div>
        </div>
      )}
    </>
  );
};
