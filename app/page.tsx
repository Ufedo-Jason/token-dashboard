'use client';

import Sidebar from '@/components/Sidebar';
import { SendTransaction } from '@/components/Send-transaction';
import WalletInfo from '@/components/WalletInfo';
import TokenList from '@/components/TokenList';
import TransactionHistory from '@/components/TransactionHistory';

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-100 dark:bg-black flex">
      
      {/* Sidebar */}
      <div className="w-64 fixed left-0 top-0 h-screen z-50">
        <Sidebar />
      </div>

      {/* Main Dashboard */}
      <main className="ml-64 flex-1 p-6">
        
        {/* Dashboard Grid */}
        <div className="grid grid-cols-12 gap-6">
          
          {/* LEFT COLUMN */}
          <div className="col-span-12 lg:col-span-8 flex flex-col gap-6">
            
            {/* Send Transaction */}
            <div className="bg-white dark:bg-zinc-900 rounded-3xl shadow-md border border-zinc-200 dark:border-zinc-800 p-6">
              <SendTransaction />
            </div>

            {/* Recent Transactions */}
            <div className="bg-white dark:bg-zinc-900 rounded-3xl shadow-md border border-zinc-200 dark:border-zinc-800 p-6">
              
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">
                  Recent Transactions
                </h2>

                <button className="text-sm px-3 py-1.5 rounded-xl bg-zinc-200 dark:bg-zinc-800 hover:opacity-80 transition">
                  View All
                </button>
              </div>

              <TransactionHistory />
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
            
            {/* Wallet */}
            <div className="bg-white dark:bg-zinc-900 rounded-3xl shadow-md border border-zinc-200 dark:border-zinc-800 p-5">
              <WalletInfo />
            </div>

            {/* Assets */}
            <div className="bg-white dark:bg-zinc-900 rounded-3xl shadow-md border border-zinc-200 dark:border-zinc-800 p-5">
              
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold">
                  Assets
                </h2>

                <span className="text-xs text-zinc-500">
                  Tokens
                </span>
              </div>

              <TokenList />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}