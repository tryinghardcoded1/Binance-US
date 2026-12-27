
import React from 'react';
import { Ticker } from '../types';
import { ArrowRight, MessageSquare, ChevronDown, QrCode } from 'lucide-react';
import { PWAInstallButton } from '../components/PWAInstallButton';

interface HomeProps {
  onLogin: () => void;
  onRegister: () => void;
  tickers: Ticker[];
}

const Home: React.FC<HomeProps> = ({ onLogin, onRegister, tickers }) => {
  return (
    <div className="min-h-screen bg-white text-black font-sans">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-4 max-w-[1400px] mx-auto">
        <div className="flex items-center gap-8">
            {/* Logo */}
            <div className="flex items-center gap-2 cursor-pointer">
                <svg className="w-6 h-6 text-black" viewBox="0 0 32 32" fill="currentColor">
                    <path d="M16 0L9.8 6.2L16 12.4L22.2 6.2L16 0ZM6.2 9.8L0 16L6.2 22.2L12.4 16L6.2 9.8ZM16 19.6L9.8 25.8L16 32L22.2 25.8L16 19.6ZM25.8 9.8L19.6 16L25.8 22.2L32 16L25.8 9.8ZM16 7.4L18.8 10.2L16 13L13.2 10.2L16 7.4Z"/>
                </svg>
                <span className="text-xl font-bold tracking-tight">BINANCE.US</span>
            </div>

            {/* Desktop Nav Links */}
            <div className="hidden lg:flex items-center gap-6 font-medium text-sm text-gray-600">
                <a href="#" className="hover:text-black">Buy Crypto</a>
                <a href="#" className="hover:text-black">Prices</a>
                <div className="flex items-center gap-1 cursor-pointer hover:text-black">
                    Trade <ChevronDown size={14}/>
                </div>
                <a href="#" className="hover:text-black">Staking</a>
                <div className="flex items-center gap-1 cursor-pointer hover:text-black">
                    Institutions <ChevronDown size={14}/>
                </div>
            </div>
        </div>

        <div className="flex items-center gap-4">
            <PWAInstallButton variant="subtle" />
            <button 
                onClick={onLogin}
                className="text-sm font-medium hover:text-binance-primaryHover transition-colors"
            >
                Log In
            </button>
            <button 
                onClick={onRegister}
                className="bg-[#FCD535] hover:bg-[#F0B90B] text-black px-6 py-2 rounded text-sm font-bold transition-all"
            >
                Sign Up
            </button>
        </div>
      </nav>

      {/* Main Hero Section */}
      <div className="max-w-[1400px] mx-auto px-6 pt-12 lg:pt-24 pb-20">
         <div className="grid lg:grid-cols-2 gap-12 items-center">
             
             {/* Text Content */}
             <div className="max-w-xl">
                 <h1 className="text-5xl md:text-[64px] font-bold leading-[1.1] mb-6 tracking-tight">
                     Buy, sell & trade crypto
                 </h1>
                 <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                     Securely buy Bitcoin and 180+ cryptocurrencies. Sign up today to trade BTC, ETH, SOL, and more with 0% trading fees* on select pairs.
                 </p>
                 
                 <div className="flex flex-col sm:flex-row gap-3 mb-12">
                     <input 
                        type="email" 
                        placeholder="Enter your email address" 
                        className="flex-1 bg-white border border-gray-200 rounded-lg px-4 py-3 text-black focus:outline-none focus:border-[#FCD535] transition-colors"
                     />
                     <button 
                        onClick={onRegister}
                        className="bg-[#FCD535] hover:bg-[#F0B90B] text-black font-bold px-8 py-3 rounded-lg flex items-center justify-center gap-2 transition-all whitespace-nowrap"
                     >
                        Sign Up <ArrowRight size={18} />
                     </button>
                 </div>

                 {/* Download App Badge */}
                 <div className="inline-flex items-center gap-4 bg-[#1E2329] text-white p-3 pr-6 rounded-xl shadow-lg cursor-pointer hover:bg-gray-800 transition-colors">
                     <div className="bg-white p-1 rounded-lg">
                        <QrCode size={40} className="text-black" />
                     </div>
                     <div>
                         <div className="text-sm font-bold">Download the</div>
                         <div className="text-sm font-bold">Binance.US app</div>
                     </div>
                     <div className="flex gap-2 ml-2">
                        <svg className="w-5 h-5 fill-current text-gray-400" viewBox="0 0 24 24"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.1 2.69-1.01 3.93-.48 1.66.71 2.42 2.21 2.42 2.21s-1.31.75-1.37 2.6c0 1.97 1.72 2.95 1.72 2.95-.36 1.36-1.12 2.89-1.78 4.89zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/></svg>
                        <svg className="w-5 h-5 fill-current text-gray-400" viewBox="0 0 24 24"><path d="M17.523 15.3414c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.5511 0 .9993.4482.9993.9993.0001.5511-.4482.9997-.9993.9997m-11.046 0c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.5511 0 .9993.4482.9993.9993 0 .5511-.4482.9997-.9993.9997m11.4045-6.02l-1.9973-3.4593c-.112-.1942-.361-.2606-.5548-.1483-.194.1118-.2607.3606-.1488.5546l1.96 3.395c-2.1795-1.0118-4.8356-1.127-7.3876 0l1.9686-3.41c.1117-.1939.045-.4427-.149-.5546-.1938-.112-.4426-.0454-.5545.1487l-2.0017 3.4682c-2.909 1.4883-4.6305 4.312-4.6305 7.6335h18.1256c0-3.3214-1.7214-6.145-4.6305-7.6334"/></svg>
                     </div>
                 </div>
             </div>

             {/* Graphic Illustration */}
             <div className="relative h-[500px] flex items-center justify-center">
                 {/* Floating Coins */}
                 <div className="absolute top-10 left-10 w-20 h-20 bg-white rounded-full shadow-2xl flex items-center justify-center animate-bounce duration-[3000ms] z-10">
                     <div className="w-16 h-16 bg-[#627EEA] rounded-full flex items-center justify-center">
                         <span className="text-white font-bold text-2xl">Ξ</span>
                     </div>
                 </div>
                 
                 <div className="absolute bottom-20 right-0 w-24 h-24 bg-white rounded-full shadow-2xl flex items-center justify-center animate-bounce duration-[4000ms] z-10">
                     <div className="w-20 h-20 bg-[#8247E5] rounded-full flex items-center justify-center">
                         <span className="text-white font-bold text-3xl">S</span>
                     </div>
                 </div>

                 <div className="absolute top-1/2 left-0 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center animate-pulse z-0">
                     <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
                 </div>

                 {/* Phone Mockup */}
                 <div className="relative w-[300px] h-[580px] bg-black rounded-[3rem] border-[8px] border-gray-800 shadow-2xl overflow-hidden transform rotate-[-5deg] hover:rotate-0 transition-transform duration-500">
                     <div className="absolute top-0 left-0 right-0 h-6 bg-black z-20 flex justify-center">
                         <div className="w-32 h-4 bg-gray-800 rounded-b-xl"></div>
                     </div>
                     {/* App Screen Simulation */}
                     <div className="w-full h-full bg-[#181A20] p-4 pt-10 text-white flex flex-col">
                         <div className="flex justify-between items-center mb-6">
                             <div className="flex items-center gap-2">
                                <div className="w-8 h-8 bg-gray-700 rounded-full"></div>
                                <div className="h-2 w-20 bg-gray-700 rounded"></div>
                             </div>
                             <div className="h-4 w-4 bg-gray-700 rounded"></div>
                         </div>
                         <div className="text-3xl font-bold mb-1">$9,881.03</div>
                         <div className="text-binance-green text-sm mb-6">+1.89%</div>
                         
                         <div className="grid grid-cols-2 gap-3 mb-6">
                             <div className="bg-gray-800 h-10 rounded-lg"></div>
                             <div className="bg-[#FCD535] h-10 rounded-lg"></div>
                         </div>
                         
                         <div className="space-y-4">
                             {[1,2,3,4].map(i => (
                                 <div key={i} className="flex items-center gap-3">
                                     <div className="w-10 h-10 bg-gray-800 rounded-full"></div>
                                     <div className="flex-1">
                                         <div className="h-2 w-24 bg-gray-800 rounded mb-1"></div>
                                         <div className="h-2 w-16 bg-gray-800 rounded"></div>
                                     </div>
                                 </div>
                             ))}
                         </div>
                     </div>
                 </div>

                 {/* Text Bubble */}
                 <div className="absolute top-1/2 right-10 bg-white p-4 rounded-2xl shadow-xl z-20 max-w-[150px] transform rotate-6">
                     <h3 className="font-bold text-2xl mb-1">0%</h3>
                     <p className="text-xs font-bold leading-tight">trading fees*</p>
                 </div>
             </div>
         </div>
         
         <p className="text-center text-gray-400 text-sm mt-12 max-w-3xl mx-auto">
             *0% maker fees apply to select pairs for Bitcoin and assets that support staking. A 0.01% taker fee applies. For full details, please visit binance.us/fees.
         </p>
      </div>

      {/* Bottom Ticker Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 py-6 px-6 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] z-50">
          <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-8 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-hide">
                  {tickers.slice(0, 4).map(ticker => {
                      const isPos = ticker.change24h >= 0;
                      return (
                          <div key={ticker.symbol} className="flex flex-col min-w-[120px]">
                              <div className="flex items-center gap-2 mb-1">
                                  <span className="font-bold text-lg">{ticker.symbol}</span>
                                  <span className={`text-sm font-medium ${isPos ? 'text-binance-green' : 'text-binance-red'}`}>
                                      ({isPos ? '+' : ''}{ticker.change24h.toFixed(2)}%)
                                  </span>
                              </div>
                              <div className="text-xl font-medium text-gray-900">
                                  ${ticker.price.toLocaleString(undefined, {minimumFractionDigits: 2})}
                              </div>
                          </div>
                      );
                  })}
              </div>
              
              <div className="flex items-center gap-4 flex-shrink-0">
                  <button className="bg-[#FCD535] hover:bg-[#F0B90B] text-black font-bold px-6 py-3 rounded-lg flex items-center gap-2 transition-all text-sm">
                      Check Prices <ArrowRight size={16}/>
                  </button>
                  <div className="w-12 h-12 bg-[#FCD535] rounded-full flex items-center justify-center cursor-pointer hover:bg-[#F0B90B] transition-colors shadow-lg">
                      <MessageSquare size={24} className="text-black"/>
                  </div>
              </div>
          </div>
      </div>
    </div>
  );
};

export default Home;
