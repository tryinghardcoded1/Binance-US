
import React, { useState } from 'react';
import { View } from '../types';
import { 
  LayoutGrid, 
  Wallet, 
  List, 
  Gift, 
  Users, 
  User, 
  Settings, 
  Layers, 
  ChevronDown, 
  ChevronRight,
  CreditCard,
  RefreshCw,
  Coins,
  PiggyBank,
  Percent,
  LineChart,
  CircleDollarSign,
  History,
  ShieldCheck
} from 'lucide-react';

interface SidebarProps {
  currentView: View;
  setView: (view: View) => void;
}

interface MenuItem {
  id: string;
  label: string;
  icon: React.ElementType;
  view?: View;
  children?: MenuItem[];
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView }) => {
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({
    'wallets': true,
    'buy_crypto': true,
    'transactions': false
  });

  const toggleGroup = (id: string) => {
    setExpandedGroups(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const NavItem = ({ item, depth = 0 }: { item: MenuItem; depth?: number }) => {
    const isExpanded = expandedGroups[item.id];
    const hasChildren = item.children && item.children.length > 0;
    const isActive = item.view === currentView;
    const isChildActive = hasChildren && item.children?.some(child => child.view === currentView);

    if (hasChildren) {
      return (
        <div className="mb-1">
          <button
            onClick={() => toggleGroup(item.id)}
            className={`w-full flex items-center justify-between px-6 py-3 text-sm font-medium transition-colors hover:text-white ${
              (isExpanded || isChildActive) ? 'text-white' : 'text-binance-textSub'
            }`}
          >
            <div className="flex items-center gap-3">
              <item.icon size={18} className={isChildActive ? 'text-binance-primary' : ''} />
              <span>{item.label}</span>
            </div>
            {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
          </button>
          
          {isExpanded && (
            <div className="bg-binance-bg/50">
              {item.children?.map(child => (
                <NavItem key={child.id} item={child} depth={depth + 1} />
              ))}
            </div>
          )}
        </div>
      );
    }

    return (
      <button
        onClick={() => item.view && setView(item.view)}
        className={`w-full flex items-center px-6 py-3 text-sm font-medium transition-all duration-200 border-l-[3px] group relative ${
          isActive 
            ? 'bg-binance-line/30 text-binance-primary border-binance-primary' 
            : 'border-transparent text-binance-textSub hover:bg-binance-line/20 hover:text-binance-textMain'
        }`}
        style={{ paddingLeft: `${1.5 + (depth * 1)}rem` }} // Indent children
      >
        {!item.icon && depth > 0 && (
           <div className={`w-1.5 h-1.5 rounded-full mr-3 ${isActive ? 'bg-binance-primary' : 'bg-binance-textSub group-hover:bg-binance-textMain'}`}></div>
        )}
        {item.icon && (
           <item.icon size={18} className={`mr-3 transition-colors ${isActive ? 'text-binance-primary' : 'group-hover:text-binance-textMain'}`} />
        )}
        {item.label}
      </button>
    );
  };

  const menuItems: MenuItem[] = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: LayoutGrid,
      view: View.DASHBOARD
    },
    {
      id: 'wallets',
      label: 'Wallets',
      icon: Wallet,
      children: [
        { id: 'fiat_spot', label: 'Fiat & Spot', icon: Coins, view: View.FIAT_AND_SPOT },
        { id: 'funding', label: 'Funding Wallet', icon: CircleDollarSign, view: View.FUNDING_WALLET },
        { id: 'earn_wallet', label: 'Earn Wallet', icon: PiggyBank, view: View.EARN_WALLET },
        { id: 'margin', label: 'Margin Wallet', icon: Percent, view: View.MARGIN_WALLET },
        { id: 'futures', label: 'Futures Wallet', icon: LineChart, view: View.FUTURES_WALLET },
      ]
    },
    {
      id: 'buy_crypto',
      label: 'Buy Crypto',
      icon: CreditCard,
      children: [
        { id: 'credit_card', label: 'Credit/Debit Card', icon: CreditCard, view: View.BUY_CRYPTO_CARD },
        { id: 'p2p', label: 'P2P Trading', icon: Users, view: View.BUY_CRYPTO_P2P },
        { id: 'convert', label: 'Convert', icon: RefreshCw, view: View.CONVERT },
      ]
    },
    {
      id: 'transactions',
      label: 'Transactions History',
      icon: History,
      children: [
        { id: 'orders', label: 'Orders', icon: List, view: View.ORDERS },
        { id: 'spot_orders', label: 'Spot Orders', icon: List, view: View.SPOT_ORDERS },
        { id: 'earn_history', label: 'Earn History', icon: PiggyBank, view: View.EARN_HISTORY },
        { id: 'funding_history', label: 'Funding History', icon: CircleDollarSign, view: View.FUNDING_HISTORY },
        { id: 'convert_history', label: 'Convert History', icon: RefreshCw, view: View.CONVERT_HISTORY },
        { id: 'p2p_history', label: 'P2P History', icon: Users, view: View.P2P_HISTORY },
      ]
    },
    {
      id: 'security',
      label: 'Security',
      icon: ShieldCheck,
      view: View.SECURITY
    },
    {
      id: 'rewards',
      label: 'Rewards Hub',
      icon: Gift,
      view: View.REWARDS
    },
    {
      id: 'referral',
      label: 'Referral',
      icon: Users,
      view: View.REFERRAL
    },
    {
      id: 'account',
      label: 'Account',
      icon: User,
      view: View.ACCOUNT
    },
    {
      id: 'sub_accounts',
      label: 'Sub Accounts',
      icon: Layers,
      view: View.SUB_ACCOUNTS
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: Settings,
      view: View.SETTINGS
    }
  ];

  return (
    <aside className="w-64 bg-binance-bg border-r border-binance-line hidden md:flex flex-col flex-shrink-0 z-30 pt-20 overflow-y-auto pb-10 scrollbar-thin">
      <nav className="flex-1 space-y-1">
        {menuItems.map(item => (
          <NavItem key={item.id} item={item} />
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
