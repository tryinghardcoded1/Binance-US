import React from 'react';
import { X } from 'lucide-react';

interface SecurityModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStartVerification?: () => void;
  title?: string;
  message?: string;
}

const SecurityModal: React.FC<SecurityModalProps> = ({
  isOpen,
  onClose,
  onStartVerification,
}) => {
  if (!isOpen) return null;

  const handleStart = () => {
    if (onStartVerification) {
      onStartVerification();
    } else {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 backdrop-blur-[2px] p-4 animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="verify-account-title"
    >
      <div
        className="bg-white w-full max-w-[380px] rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.45)] relative px-7 pt-10 pb-7 text-center"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 text-[#707A8A] hover:text-[#1E2329] transition-colors p-1 rounded-md cursor-pointer"
        >
          <X size={20} strokeWidth={2.5} />
        </button>

        {/* ID Card Scanner Illustration matching reference */}
        <div className="flex justify-center mb-5">
          <svg
            width="96"
            height="84"
            viewBox="0 0 96 84"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            {/* Subtle sparkle accents */}
            <path d="M65 7L67.5 9.5L65 12L62.5 9.5L65 7Z" fill="#DCE0E5" />
            <path d="M46 72L48 74L46 76L44 74L46 72Z" fill="#DCE0E5" />
            <circle cx="24" cy="68" r="1.4" fill="#E6E8EA" />

            {/* Upper half of ID card */}
            <rect x="18" y="18" width="60" height="24" fill="#707A8A" />
            {/* Lower half of ID card */}
            <rect x="18" y="42" width="60" height="23" fill="#EAECEF" />

            {/* Left photo box */}
            <rect x="24" y="26" width="18" height="31" fill="#FFFFFF" />
            {/* Person head (yellow, split by scanner line) */}
            <circle cx="33" cy="36" r="5" fill="#F0B90B" />
            {/* Person shoulders */}
            <path d="M26 53C26 48.5 29.1 45.5 33 45.5C36.9 45.5 40 48.5 40 53V57H26V53Z" fill="#5E6673" />

            {/* Right lines on top dark half (yellow) */}
            <rect x="47" y="27" width="12" height="3" fill="#F0B90B" />
            <rect x="47" y="34" width="24" height="3" fill="#FCD535" />

            {/* Right lines on bottom light half (slate) */}
            <rect x="47" y="47" width="24" height="3" fill="#707A8A" />
            <rect x="47" y="54" width="24" height="3" fill="#707A8A" />

            {/* Scanner laser bar across middle */}
            <rect x="13" y="39.5" width="70" height="3.2" rx="1" fill="#5E6673" />
          </svg>
        </div>

        <h2
          id="verify-account-title"
          className="text-[22px] font-bold text-[#1E2329] mb-3 tracking-tight"
        >
          Verify Account
        </h2>

        <p className="text-[14px] text-[#707A8A] leading-relaxed mb-7 max-w-[280px] mx-auto">
          Complete verification to continue with the transaction method.
        </p>

        <button
          type="button"
          onClick={handleStart}
          className="w-full bg-[#FCD535] hover:bg-[#F0B90B] active:scale-[0.99] text-[#1E2329] font-semibold text-[15px] py-3 rounded-md transition-all cursor-pointer"
        >
          Start Now
        </button>

        <p className="text-[13px] text-[#848E9C] mt-5">
          Learn more in{' '}
          <button
            type="button"
            onClick={handleStart}
            className="text-[#D99B00] hover:text-[#B88200] hover:underline font-medium cursor-pointer"
          >
            Verification Center
          </button>
        </p>
      </div>
    </div>
  );
};

export default SecurityModal;
