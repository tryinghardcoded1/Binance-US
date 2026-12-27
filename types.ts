
export interface User {
  username: string;
  isLoggedIn: boolean;
  balance: {
    USDT: number;
    BTC: number;
    ETH: number;
    BNB: number;
    [key: string]: number; // Allow dynamic access
  };
}

export interface Ticker {
  symbol: string;
  price: number;
  change24h: number; // Percentage
  volume: number;
  high: number;
  low: number;
}

export interface Order {
  price: number;
  amount: number;
  total: number;
  type: 'buy' | 'sell';
}

export enum View {
  HOME = 'HOME',
  LOGIN = 'LOGIN',
  DASHBOARD = 'DASHBOARD',
  
  // Wallet Group
  FIAT_AND_SPOT = 'FIAT_AND_SPOT',
  FUNDING_WALLET = 'FUNDING_WALLET',
  EARN_WALLET = 'EARN_WALLET',
  MARGIN_WALLET = 'MARGIN_WALLET',
  FUTURES_WALLET = 'FUTURES_WALLET',

  // Buy Crypto Group
  BUY_CRYPTO_CARD = 'BUY_CRYPTO_CARD',
  BUY_CRYPTO_P2P = 'BUY_CRYPTO_P2P',
  CONVERT = 'CONVERT',

  // Transaction History Group
  SPOT_ORDERS = 'SPOT_ORDERS',
  EARN_HISTORY = 'EARN_HISTORY',
  FUNDING_HISTORY = 'FUNDING_HISTORY',
  CONVERT_HISTORY = 'CONVERT_HISTORY',
  P2P_HISTORY = 'P2P_HISTORY',

  // Legacy/Other
  ASSETS = 'ASSETS',
  DEPOSIT = 'DEPOSIT',
  ORDERS = 'ORDERS', // General Orders
  TRADE = 'TRADE',
  EARN = 'EARN', // General Earn page
  BUY_CRYPTO = 'BUY_CRYPTO', // General Buy Crypto page
  FUTURES = 'FUTURES', // General Futures page
  SQUARE = 'SQUARE',
  MORE = 'MORE',
  REWARDS = 'REWARDS',
  REFERRAL = 'REFERRAL',
  ACCOUNT = 'ACCOUNT',
  SUB_ACCOUNTS = 'SUB_ACCOUNTS',
  SETTINGS = 'SETTINGS',
  SECURITY = 'SECURITY'
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface DashboardProps {
  user: User;
  tickers: Ticker[];
  onSelectTicker: (ticker: Ticker) => void;
  setView: (view: View) => void;
  onWithdraw: () => void;
  onDeposit: () => void;
}

export interface AssetsProps {
  user: User;
  tickers: Ticker[];
  onWithdraw: () => void;
  onDeposit: () => void;
  onSend: () => void;
  onNavigateToTrade: (ticker: Ticker) => void;
  onDeductBalance: (symbol: string, amount: number) => void;
  setView?: (view: View) => void;
}

export interface DepositProps {
  user: User;
  tickers: Ticker[];
  onDeductBalance: (symbol: string, amount: number) => void;
  onWithdraw?: () => void;
}
