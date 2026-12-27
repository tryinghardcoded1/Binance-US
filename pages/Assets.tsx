import React, { useState } from 'react';
import { AssetsProps, View } from '../types';
import CryptoIcon from '../components/CryptoIcon';
import {
  Upload,
  Download,
  ArrowUpDown,
  MoreHorizontal,
  Copy,
  Check,
  Search,
  Maximize,
  X,
  FileText,
  ChevronRight,
  ChevronDown,
  HelpCircle,
  ExternalLink,
  Filter,
  Home,
  BarChart2,
  ArrowLeftRight,
  Compass,
  Coins,
  LayoutGrid,
} from 'lucide-react';

const Assets: React.FC<AssetsProps> = ({
  user,
  tickers,
  onWithdraw,
  onDeposit,
  onSend,
  onNavigateToTrade,
  setView,
}) => {
  const [walletMode, setWalletMode] = useState<'Exchange' | 'Web3'>('Web3');
  const [activeAssetTab, setActiveAssetTab] = useState<'crypto' | 'collectibles'>('crypto');
  const [activeBottomTab, setActiveBottomTab] = useState<'home' | 'markets' | 'swap' | 'earn' | 'discover'>('home');
  const [showPromoBanner, setShowPromoBanner] = useState(true);
  const [copiedAddress, setCopiedAddress] = useState(false);

  const [showTransactionModal, setShowTransactionModal] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState<any>(null);
  const [selectedAssetFilter, setSelectedAssetFilter] = useState<string | null>(null);
  const [showMoreMenu, setShowMoreMenu] = useState(false);

  // Search & Help States
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [activeArticle, setActiveArticle] = useState<number | null>(null);

  // Calculate Total Estimated Balance in USD
  const totalUsd = Object.entries(user.balance).reduce((acc, [symbol, val]) => {
    const amount = val as number;
    if (symbol === 'USDT') return acc + amount;
    const t = tickers.find((tick) => tick.symbol === symbol);
    return acc + amount * (t ? t.price : 0);
  }, 0);

  const myWalletAddressShort = '0x5744...c9c2';
  const myWalletAddressFull = '0x57448f2f160d7ae654aedd3c0d61e7eb7c06c9c2';

  const handleCopyAddress = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(myWalletAddressFull).catch(() => {});
    }
    setCopiedAddress(true);
    setTimeout(() => setCopiedAddress(false), 1800);
  };

  // Transaction History
  const transactionHistory = [
    {
      id: 'tx-eth-1',
      type: 'Transfer',
      asset: 'ETH',
      amount: 5.597449,
      value: 16954.75,
      status: 'Completed',
      date: '1 hour ago',
      to: '0x57448f2f160d7ae654aedd3c0d61e7eb7c06c9c2',
      fullTo: '0x57448f2f160d7ae654aedd3c0d61e7eb7c06c9c2',
      from: '0x978e75381d64fb18af7112e42fa76a211a773456',
      txHash: '0x9676a265c690807c9b520b8061e99726da42aea94987b9c038eab585eec992b5',
      fee: '$0.32',
      chain: 'eth',
    },
    {
      id: 'tx-btc-1',
      type: 'Deposit',
      asset: 'BTC',
      amount: 0.15,
      value: 10120.5,
      status: 'Completed',
      date: 'Nov 26, 2025 10:23AM',
      to: 'bc1qxy2kgdy...9j45q',
      fullTo: 'bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjh9j45q',
      from: 'bc1qar0srrr7xfkvy5l643lydnw9re59gtzzwf5mdq',
      txHash: 'a1075db55d416d3ca199f55b6084e2115b9345e16c5cf302fc80e9d5fbf5d48d',
      fee: '0.00005 BTC',
      chain: 'Bitcoin',
    },
    {
      id: 'tx-usdt-1',
      type: 'Transfer',
      asset: 'USDT',
      amount: 5000.0,
      value: 5000.0,
      status: 'Completed',
      date: 'Nov 26, 2025 03:45PM',
      to: 'TN3W4H6rKD...JkL5',
      fullTo: 'TN3W4H6rKDeM8c7h5F4k9L3m2n1j23JkL5',
      from: 'TUQEzVoS59dLzsLqT2cEXDHNFU4v3ojmiD',
      txHash: '7f9c2d3e4b5a6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1',
      fee: '13.5 TRX',
      chain: 'TRX',
    },
    {
      id: 'tx-bnb-1',
      type: 'Withdraw',
      asset: 'BNB',
      amount: 2.5,
      value: 1487.5,
      status: 'Completed',
      date: 'Nov 26, 2025 08:12PM',
      to: '0x321a987...Cba1',
      fullTo: '0x321a987b654c321d098e765f4321a987b654Cba1',
      from: '0x78a123b456c789d0123e456f7890a123b456Gr4P',
      txHash: '0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef12345678',
      fee: '0.0005 BNB',
      chain: 'BSC',
    },
  ];

  const filteredHistory = selectedAssetFilter
    ? transactionHistory.filter((tx) => tx.asset === selectedAssetFilter)
    : transactionHistory;

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value.toLowerCase();
    setSearchQuery(query);

    const keywords = ['send', 'receive', 'pay', 'transfer', 'withdraw'];
    if (keywords.some((k) => query.includes(k))) {
      setShowSearchResults(true);
    } else {
      setShowSearchResults(false);
    }
  };

  const openArticle = (id: number) => {
    setActiveArticle(id);
    setShowHelpModal(true);
    setShowSearchResults(false);
    setSearchQuery('');
  };

  const handleTransactionClick = (tx: any) => {
    setSelectedTransaction(tx);
    setShowTransactionModal(true);
  };

  const helpArticles = [
    {
      id: 1,
      title: 'Why are my withdrawals or transfers restricted?',
      content:
        'To ensure the security of your account and comply with verification policies, identity verification is required before sending or withdrawing funds to external addresses.',
    },
    {
      id: 2,
      title: 'How to verify account and enable transfers?',
      content:
        'Open the Verification Center from your Account settings or click Start Now on the verification prompt to complete identity verification.',
    },
    {
      id: 3,
      title: 'Security Checks and Transaction Times',
      content:
        'Once verified, transfers and withdrawals are processed automatically depending on network congestion.',
    },
  ];

  // Ordered asset list matching Image 2 (BNB, ETH, BTC, DOGE, USDT + any other positive assets)
  const orderedSymbols = ['BNB', 'ETH', 'BTC', 'DOGE', 'USDT'];
  const extraSymbols = Object.keys(user.balance).filter(
    (s) => !orderedSymbols.includes(s) && (user.balance[s] || 0) > 0
  );
  const displayedSymbols = [...orderedSymbols, ...extraSymbols];

  const handleBottomNav = (tab: 'home' | 'markets' | 'swap' | 'earn' | 'discover') => {
    setActiveBottomTab(tab);
    if (tab === 'markets' && setView) {
      setView(View.DASHBOARD);
    } else if (tab === 'swap') {
      const btc = tickers.find((t) => t.symbol === 'BTC') || tickers[0];
      if (btc) onNavigateToTrade(btc);
    } else if (tab === 'earn' && setView) {
      setView(View.EARN);
    } else if (tab === 'discover' && setView) {
      setView(View.SQUARE);
    }
  };

  return (
    <div className="min-h-full bg-[#181A20] py-4 sm:py-8 px-3 sm:px-6 animate-fade-in flex justify-center">
      {/* Wallet Phone-Style Card matching Image 2 */}
      <div className="w-full max-w-[420px] bg-[#181A20] sm:bg-[#181A20] border border-[#2B3139] rounded-[24px] shadow-2xl relative flex flex-col overflow-hidden">
        {/* Scrollable Content Area */}
        <div className="p-5 pb-6 flex-1 overflow-y-auto">
          {/* Top Header Bar */}
          <div className="flex items-center justify-between mb-6">
            {/* Left Wallet Avatar + Dropdown */}
            <button
              type="button"
              onClick={() => setView?.(View.ACCOUNT)}
              className="flex items-center gap-1.5 group cursor-pointer"
              title="Account"
            >
              <div className="w-8 h-8 rounded-[9px] bg-[#FCD535] flex items-center justify-center shrink-0">
                <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#181A20]" fill="currentColor">
                  <path d="M5.5 6.5C4.1 6.5 3 7.6 3 9c0 .9.5 1.7 1.2 2.1C4.1 11.7 4 12.3 4 13c0 4.1 3.6 7.5 8 7.5s8-3.4 8-7.5c0-.7-.1-1.3-.2-1.9.7-.4 1.2-1.2 1.2-2.1 0-1.4-1.1-2.5-2.5-2.5-.9 0-1.7.5-2.1 1.2-1.3-.5-2.8-.7-4.4-.7s-3.1.2-4.4.7C7.2 7 6.4 6.5 5.5 6.5zm3.5 6.2a1.1 1.1 0 110 2.2 1.1 1.1 0 010-2.2zm6 0a1.1 1.1 0 110 2.2 1.1 1.1 0 010-2.2zm-3 2.3l1.4 1.2c.3.2.2.8-.2.8h-2.4c-.4 0-.5-.6-.2-.8l1.4-1.2z" />
                </svg>
              </div>
              <ChevronDown size={14} className="text-[#848E9C] group-hover:text-white transition-colors" />
            </button>

            {/* Center Segmented Control: Exchange | Web3 */}
            <div className="flex items-center bg-[#23272F] border border-[#2B3139] rounded-lg p-0.5">
              <button
                type="button"
                onClick={() => setWalletMode('Exchange')}
                className={`px-4 py-1 text-[13px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  walletMode === 'Exchange'
                    ? 'bg-[#181A20] text-white shadow-sm'
                    : 'text-[#848E9C] hover:text-white'
                }`}
              >
                Exchange
              </button>
              <button
                type="button"
                onClick={() => setWalletMode('Web3')}
                className={`px-4 py-1 text-[13px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  walletMode === 'Web3'
                    ? 'bg-[#181A20] text-white shadow-sm'
                    : 'text-[#848E9C] hover:text-white'
                }`}
              >
                Web3
              </button>
            </div>

            {/* Right Utility Icons */}
            <div className="flex items-center gap-4 text-[#848E9C]">
              <button
                type="button"
                onClick={onDeposit}
                aria-label="Scan or Deposit"
                className="hover:text-white transition-colors cursor-pointer"
              >
                <Maximize size={18} />
              </button>
              <button
                type="button"
                onClick={() => setShowSearchResults(!showSearchResults)}
                aria-label="Search"
                className="hover:text-white transition-colors cursor-pointer"
              >
                <Search size={18} />
              </button>
            </div>
          </div>

          {/* Search Bar Overlay */}
          {(showSearchResults || searchQuery) && (
            <div className="mb-5">
              <div className="bg-[#1E2329] border border-[#2B3139] rounded-xl shadow-xl overflow-hidden">
                <div className="p-3 border-b border-[#2B3139] flex items-center gap-2">
                  <Search size={15} className="text-[#848E9C]" />
                  <input
                    type="text"
                    autoFocus
                    placeholder="Search send, receive, transfer..."
                    className="bg-transparent text-white text-sm w-full focus:outline-none"
                    value={searchQuery}
                    onChange={handleSearch}
                  />
                  <X
                    size={15}
                    className="text-[#848E9C] cursor-pointer hover:text-white"
                    onClick={() => {
                      setSearchQuery('');
                      setShowSearchResults(false);
                    }}
                  />
                </div>
                {showSearchResults && (
                  <div className="bg-[#181A20] max-h-56 overflow-y-auto">
                    <div className="px-3 py-2 text-[11px] font-semibold text-[#848E9C]">
                      Help Center
                    </div>
                    {helpArticles.map((article) => (
                      <div
                        key={article.id}
                        onClick={() => openArticle(article.id)}
                        className="p-3 hover:bg-[#2B3139]/50 cursor-pointer border-t border-[#2B3139]/50 flex items-start gap-3"
                      >
                        <FileText size={16} className="text-[#FCD535] mt-0.5 shrink-0" />
                        <div className="min-w-0 flex-1">
                          <div className="text-sm text-white font-medium">{article.title}</div>
                          <div className="text-xs text-[#848E9C] truncate">{article.content}</div>
                        </div>
                        <ChevronRight size={15} className="text-[#848E9C] shrink-0" />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Wallet Owner & Balance */}
          <div className="mb-6">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="text-[15px] font-medium text-[#EAECEF]">
                {user.username ? `${user.username}'s Wallet` : "John's Wallet"}
              </span>
              <button
                type="button"
                onClick={handleCopyAddress}
                title={myWalletAddressFull}
                className="inline-flex items-center gap-1 text-[13px] text-[#848E9C] hover:text-white transition-colors cursor-pointer"
              >
                <span className="font-mono">{myWalletAddressShort}</span>
                {copiedAddress ? (
                  <Check size={13} className="text-[#0ECB81]" />
                ) : (
                  <Copy size={13} />
                )}
              </button>
            </div>

            <div className="flex items-baseline gap-2.5">
              <span className="text-[36px] leading-none font-bold text-white tracking-tight tabular-nums">
                $
                {totalUsd.toLocaleString('en-US', {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </span>
              <span className="text-[13px] font-medium text-[#0ECB81] tabular-nums">
                +0.21%
              </span>
            </div>
          </div>

          {/* Action Buttons Row: Send, Receive, Transfer, More */}
          <div className="grid grid-cols-4 gap-3 mb-6">
            <button
              type="button"
              onClick={onSend}
              className="flex flex-col items-center gap-2 group cursor-pointer"
            >
              <div className="w-[52px] h-[52px] rounded-2xl bg-[#1E2329] border border-[#2B3139] group-hover:bg-[#2B3139] flex items-center justify-center transition-colors">
                <Upload size={20} className="text-[#EAECEF]" />
              </div>
              <span className="text-[13px] text-[#EAECEF] font-normal">Send</span>
            </button>

            <button
              type="button"
              onClick={onDeposit}
              className="flex flex-col items-center gap-2 group cursor-pointer"
            >
              <div className="w-[52px] h-[52px] rounded-2xl bg-[#1E2329] border border-[#2B3139] group-hover:bg-[#2B3139] flex items-center justify-center transition-colors">
                <Download size={20} className="text-[#EAECEF]" />
              </div>
              <span className="text-[13px] text-[#EAECEF] font-normal">Receive</span>
            </button>

            <button
              type="button"
              onClick={onWithdraw}
              className="flex flex-col items-center gap-2 group cursor-pointer"
            >
              <div className="w-[52px] h-[52px] rounded-2xl bg-[#1E2329] border border-[#2B3139] group-hover:bg-[#2B3139] flex items-center justify-center transition-colors">
                <ArrowUpDown size={20} className="text-[#EAECEF]" />
              </div>
              <span className="text-[13px] text-[#EAECEF] font-normal">Transfer</span>
            </button>

            <button
              type="button"
              onClick={() => setShowMoreMenu(!showMoreMenu)}
              className="flex flex-col items-center gap-2 group cursor-pointer"
            >
              <div className="w-[52px] h-[52px] rounded-2xl bg-[#1E2329] border border-[#2B3139] group-hover:bg-[#2B3139] flex items-center justify-center transition-colors">
                <MoreHorizontal size={20} className="text-[#EAECEF]" />
              </div>
              <span className="text-[13px] text-[#EAECEF] font-normal">More</span>
            </button>
          </div>

          {/* Optional Quick More Strip */}
          {showMoreMenu && (
            <div className="mb-5 p-3 bg-[#1E2329] border border-[#2B3139] rounded-xl flex items-center justify-between gap-2 animate-fade-in">
              <button
                type="button"
                onClick={onWithdraw}
                className="flex-1 py-2 px-3 rounded-lg bg-[#2B3139]/60 hover:bg-[#2B3139] text-xs font-medium text-white transition-colors cursor-pointer"
              >
                Withdraw
              </button>
              <button
                type="button"
                onClick={() => setView?.(View.ACCOUNT)}
                className="flex-1 py-2 px-3 rounded-lg bg-[#2B3139]/60 hover:bg-[#2B3139] text-xs font-medium text-white transition-colors cursor-pointer"
              >
                Verify ID
              </button>
              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById('recent-activity');
                  el?.scrollIntoView({ behavior: 'smooth' });
                  setShowMoreMenu(false);
                }}
                className="flex-1 py-2 px-3 rounded-lg bg-[#2B3139]/60 hover:bg-[#2B3139] text-xs font-medium text-white transition-colors cursor-pointer"
              >
                History
              </button>
            </div>
          )}

          {/* Promotional Airdrop Banner matching Image 2 */}
          {showPromoBanner && (
            <div className="relative bg-[#1E2329] border border-[#2B3139]/70 rounded-xl p-4 mb-6 flex items-center justify-between overflow-hidden">
              <div className="relative z-10 pr-2">
                <div className="text-[12px] text-[#848E9C]">$500,000 Exclusive Airdrop</div>
                <div className="text-[14px] font-semibold text-white mt-0.5">
                  Swap to win up to 1 BTC
                </div>
                <button
                  type="button"
                  onClick={() => handleBottomNav('swap')}
                  className="text-[#FCD535] text-[12px] font-semibold mt-2 hover:underline cursor-pointer"
                >
                  Join Now
                </button>
              </div>

              {/* Golden Portal & Floating Coins Illustration */}
              <div className="relative z-10 w-24 h-16 shrink-0 flex items-center justify-center mr-2">
                <svg viewBox="0 0 110 74" className="w-full h-full" fill="none" aria-hidden="true">
                  <defs>
                    <radialGradient id="portalGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#FCD535" stopOpacity="0.6" />
                      <stop offset="100%" stopColor="#FCD535" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  <ellipse cx="55" cy="56" rx="34" ry="12" fill="url(#portalGlow)" />
                  <ellipse cx="55" cy="56" rx="28" ry="8" stroke="#F0B90B" strokeWidth="1.5" strokeOpacity="0.7" />
                  <ellipse cx="55" cy="56" rx="20" ry="5.5" stroke="#FCD535" strokeWidth="1" strokeOpacity="0.5" />
                  {/* Floating coins */}
                  <circle cx="38" cy="18" r="5" fill="#FCD535" />
                  <circle cx="54" cy="30" r="8" fill="#F7931A" />
                  <path d="M52 27v6m2-6v6m-3-5h3.2c1 0 1.5.5 1.5 1.2s-.5 1.3-1.5 1.3H51m0 0h3.4c1 0 1.6.5 1.6 1.3s-.6 1.2-1.6 1.2H51" stroke="#fff" strokeWidth="1.1" strokeLinecap="round" />
                  <circle cx="77" cy="36" r="7" fill="#F3BA2F" />
                  <circle cx="36" cy="44" r="7.5" fill="#627EEA" />
                  <circle cx="82" cy="18" r="4" fill="#F6465D" />
                  <circle cx="24" cy="28" r="3" fill="#26A17B" />
                </svg>
              </div>

              <button
                type="button"
                onClick={() => setShowPromoBanner(false)}
                aria-label="Dismiss banner"
                className="absolute top-2.5 right-2.5 text-[#848E9C] hover:text-white transition-colors cursor-pointer"
              >
                <X size={14} />
              </button>
            </div>
          )}

          {/* Crypto / Collectibles Tabs */}
          <div className="mb-3">
            <div className="flex items-center gap-6 border-b border-[#2B3139] pb-2">
              <button
                type="button"
                onClick={() => setActiveAssetTab('crypto')}
                className={`relative pb-1 text-[15px] font-semibold transition-colors cursor-pointer ${
                  activeAssetTab === 'crypto' ? 'text-white' : 'text-[#848E9C] hover:text-white'
                }`}
              >
                Crypto
                {activeAssetTab === 'crypto' && (
                  <span className="absolute left-1/2 -translate-x-1/2 -bottom-[9px] w-5 h-[3px] bg-[#FCD535] rounded-full" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setActiveAssetTab('collectibles')}
                className={`relative pb-1 text-[15px] font-medium transition-colors cursor-pointer ${
                  activeAssetTab === 'collectibles'
                    ? 'text-white'
                    : 'text-[#848E9C] hover:text-white'
                }`}
              >
                Collectibles
                {activeAssetTab === 'collectibles' && (
                  <span className="absolute left-1/2 -translate-x-1/2 -bottom-[9px] w-5 h-[3px] bg-[#FCD535] rounded-full" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setSelectedAssetFilter(null)}
                title="Show all assets"
                className="ml-auto text-[#848E9C] hover:text-white transition-colors cursor-pointer"
              >
                <LayoutGrid size={17} />
              </button>
            </div>

            {/* Asset Rows */}
            {activeAssetTab === 'crypto' ? (
              <div className="divide-y divide-[#2B3139]/30 mt-1">
                {displayedSymbols.map((symbol) => {
                  const amount = user.balance[symbol] ?? 0;
                  const ticker = tickers.find((t) => t.symbol === symbol);
                  const price =
                    ticker?.price ??
                    (symbol === 'USDT' ? 1.0 : symbol === 'DOGE' ? 0.058 : 1);
                  const change =
                    ticker?.change24h ?? (symbol === 'DOGE' ? 0.36 : 0.0);
                  const value = amount * price;

                  const displayAmount =
                    amount === 0
                      ? '0.00'
                      : symbol === 'ETH'
                      ? amount.toFixed(6).replace(/\.?0+$/, '')
                      : symbol === 'BNB'
                      ? amount.toFixed(5).replace(/\.?0+$/, '')
                      : amount.toFixed(4);

                  const isSelected = selectedAssetFilter === symbol;

                  return (
                    <div
                      key={symbol}
                      onClick={() => setSelectedAssetFilter(isSelected ? null : symbol)}
                      className={`flex items-center justify-between py-3.5 px-2 -mx-2 rounded-xl cursor-pointer transition-colors ${
                        isSelected
                          ? 'bg-[#2B3139]/60'
                          : 'hover:bg-[#1E2329]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <CryptoIcon symbol={symbol} size="md" />
                        <div>
                          <div className="font-semibold text-[#EAECEF] text-[15px] leading-tight">
                            {symbol}
                          </div>
                          <div className="text-[12px] mt-0.5 tabular-nums flex items-center gap-1.5">
                            <span className="text-[#848E9C]">
                              $
                              {price.toLocaleString('en-US', {
                                minimumFractionDigits: price < 1 ? 3 : 2,
                                maximumFractionDigits: price < 1 ? 3 : 2,
                              })}
                            </span>
                            <span
                              className={
                                change >= 0 ? 'text-[#0ECB81]' : 'text-[#F6465D]'
                              }
                            >
                              {change >= 0 ? '+' : ''}
                              {change.toFixed(2)}%
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="font-semibold text-[#EAECEF] text-[15px] leading-tight tabular-nums">
                          {displayAmount}
                        </div>
                        <div className="text-[#848E9C] text-[12px] mt-0.5 tabular-nums">
                          $
                          {value.toLocaleString('en-US', {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="py-10 text-center">
                <p className="text-sm text-[#848E9C] mb-2">No collectibles found in this wallet</p>
                <button
                  type="button"
                  onClick={() => setActiveAssetTab('crypto')}
                  className="text-xs font-medium text-[#FCD535] hover:underline cursor-pointer"
                >
                  View Crypto Assets
                </button>
              </div>
            )}
          </div>

          {/* Recent Activity Section */}
          <div id="recent-activity" className="pt-4 border-t border-[#2B3139]/70">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-[#EAECEF]">Recent Activity</h3>
              {selectedAssetFilter && (
                <button
                  type="button"
                  onClick={() => setSelectedAssetFilter(null)}
                  className="text-xs text-[#FCD535] cursor-pointer flex items-center gap-1 hover:underline"
                >
                  <Filter size={12} /> {selectedAssetFilter} Only (Clear)
                </button>
              )}
            </div>

            <div className="space-y-2">
              {filteredHistory.length > 0 ? (
                filteredHistory.map((tx) => (
                  <div
                    key={tx.id}
                    onClick={() => handleTransactionClick(tx)}
                    className="flex justify-between items-center cursor-pointer hover:bg-[#1E2329] p-2 -mx-2 rounded-lg transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <CryptoIcon symbol={tx.asset} size="sm" />
                      <div>
                        <div className="text-sm text-[#EAECEF] font-medium">
                          {tx.type} {tx.asset}
                        </div>
                        <div className="text-[11px] text-[#848E9C]">{tx.date}</div>
                      </div>
                    </div>
                    <div className="text-right tabular-nums">
                      <div
                        className={`text-sm font-semibold ${
                          tx.type === 'Deposit' ? 'text-[#0ECB81]' : 'text-[#EAECEF]'
                        }`}
                      >
                        {tx.type === 'Deposit' ? '+' : '-'}
                        {Number(tx.amount).toFixed(4)}
                      </div>
                      <div className="text-[11px] text-[#0ECB81]">{tx.status}</div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-6 text-[#848E9C] text-xs">
                  No transaction history for {selectedAssetFilter}.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Navigation Bar matching Image 2 */}
        <nav
          aria-label="Wallet navigation"
          className="bg-[#181A20] border-t border-[#2B3139] px-2 py-2 grid grid-cols-5 items-center"
        >
          <button
            type="button"
            onClick={() => handleBottomNav('home')}
            className={`flex flex-col items-center gap-1 py-1 cursor-pointer transition-colors ${
              activeBottomTab === 'home' ? 'text-white' : 'text-[#848E9C] hover:text-white'
            }`}
          >
            <Home size={18} />
            <span className="text-[11px] font-medium">Home</span>
          </button>

          <button
            type="button"
            onClick={() => handleBottomNav('markets')}
            className={`flex flex-col items-center gap-1 py-1 cursor-pointer transition-colors ${
              activeBottomTab === 'markets' ? 'text-white' : 'text-[#848E9C] hover:text-white'
            }`}
          >
            <BarChart2 size={18} />
            <span className="text-[11px] font-medium">Markets</span>
          </button>

          <button
            type="button"
            onClick={() => handleBottomNav('swap')}
            className={`flex flex-col items-center gap-1 py-1 cursor-pointer transition-colors ${
              activeBottomTab === 'swap' ? 'text-white' : 'text-[#848E9C] hover:text-white'
            }`}
          >
            <ArrowLeftRight size={18} />
            <span className="text-[11px] font-medium">Swap</span>
          </button>

          <button
            type="button"
            onClick={() => handleBottomNav('earn')}
            className={`flex flex-col items-center gap-1 py-1 cursor-pointer transition-colors ${
              activeBottomTab === 'earn' ? 'text-white' : 'text-[#848E9C] hover:text-white'
            }`}
          >
            <Coins size={18} />
            <span className="text-[11px] font-medium">Earn</span>
          </button>

          <button
            type="button"
            onClick={() => handleBottomNav('discover')}
            className={`flex flex-col items-center gap-1 py-1 cursor-pointer transition-colors ${
              activeBottomTab === 'discover' ? 'text-white' : 'text-[#848E9C] hover:text-white'
            }`}
          >
            <Compass size={18} />
            <span className="text-[11px] font-medium">Discover</span>
          </button>
        </nav>
      </div>

      {/* Transaction Details Modal */}
      {showTransactionModal && selectedTransaction && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-[#1E2329] border border-[#2B3139] w-full max-w-md rounded-xl shadow-2xl overflow-hidden">
            <div className="p-4 border-b border-[#2B3139] flex justify-between items-center bg-[#181A20]">
              <h3 className="font-bold text-white text-lg">
                {selectedTransaction.type} Details
              </h3>
              <button
                type="button"
                onClick={() => setShowTransactionModal(false)}
                className="text-[#848E9C] hover:text-white cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>
            <div className="p-6 space-y-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-1 tabular-nums">
                  {Number(selectedTransaction.amount) > 0 ? '+' : ''}
                  {Number(selectedTransaction.amount)
                    .toFixed(6)
                    .replace(/\.?0+$/, '')}{' '}
                  {selectedTransaction.asset}
                </div>
                <div className="text-sm text-[#848E9C] tabular-nums">
                  ($
                  {selectedTransaction.value.toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                  })}
                  )
                </div>
              </div>

              <div className="space-y-4 text-sm bg-[#181A20] p-4 rounded-lg border border-[#2B3139]">
                <div className="grid grid-cols-3 gap-2">
                  <div className="text-[#848E9C]">Chain</div>
                  <div className="col-span-2 text-white font-medium text-right uppercase">
                    {selectedTransaction.chain || selectedTransaction.network || 'ETH'}
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <div className="text-[#848E9C]">Action</div>
                  <div className="col-span-2 text-white font-medium text-right">
                    {selectedTransaction.type}
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <div className="text-[#848E9C]">Time</div>
                  <div className="col-span-2 text-white text-right">
                    {selectedTransaction.date}
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <div className="text-[#848E9C]">Asset</div>
                  <div className="col-span-2 text-white text-right">Token</div>
                </div>
              </div>

              <div className="space-y-4 text-sm">
                {selectedTransaction.from && (
                  <div>
                    <div className="text-[#848E9C] mb-1">From</div>
                    <div className="bg-[#181A20] p-3 rounded font-mono text-xs text-white break-all">
                      {selectedTransaction.from}
                    </div>
                  </div>
                )}

                {selectedTransaction.fullTo && (
                  <div>
                    <div className="text-[#848E9C] mb-1">To</div>
                    <div className="bg-[#181A20] p-3 rounded font-mono text-xs text-white break-all">
                      {selectedTransaction.fullTo}
                    </div>
                  </div>
                )}

                {selectedTransaction.txHash && (
                  <div>
                    <div className="text-[#848E9C] mb-1">Transaction Hash</div>
                    <div className="bg-[#181A20] p-3 rounded font-mono text-xs text-white break-all flex justify-between items-start gap-2">
                      {selectedTransaction.txHash}
                      <ExternalLink size={12} className="shrink-0 text-[#FCD535] mt-1" />
                    </div>
                  </div>
                )}

                {selectedTransaction.fee && (
                  <div className="flex justify-between border-t border-[#2B3139] pt-4">
                    <span className="text-[#848E9C]">Transaction Fee</span>
                    <span className="text-white tabular-nums">{selectedTransaction.fee}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Help Article Modal */}
      {showHelpModal && activeArticle !== null && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-[#1E2329] border border-[#2B3139] w-full max-w-lg rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
            <div className="p-4 border-b border-[#2B3139] flex justify-between items-center bg-[#181A20]">
              <h3 className="font-bold text-white flex items-center gap-2">
                <HelpCircle size={18} className="text-[#FCD535]" /> Help Center
              </h3>
              <button
                type="button"
                onClick={() => setShowHelpModal(false)}
                className="text-[#848E9C] hover:text-white cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>
            <div className="p-6 overflow-y-auto">
              {helpArticles
                .filter((a) => a.id === activeArticle)
                .map((article) => (
                  <div key={article.id}>
                    <h2 className="text-xl font-bold text-white mb-4">{article.title}</h2>
                    <div className="text-gray-300 text-sm leading-7 space-y-4">
                      <p>{article.content}</p>
                    </div>
                  </div>
                ))}
            </div>
            <div className="p-4 border-t border-[#2B3139] bg-[#181A20] flex justify-end">
              <button
                type="button"
                onClick={() => setShowHelpModal(false)}
                className="px-6 py-2 bg-[#2B3139] text-white rounded hover:bg-[#474D57] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Assets;
