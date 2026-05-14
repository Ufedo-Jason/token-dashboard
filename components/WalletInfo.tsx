'use client'

import { useEffect, useState } from 'react'
import { useBalance, useAccount } from 'wagmi'

export default function WalletInfo() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const { address } = useAccount()

  const { data, isLoading, error } = useBalance({
    address,
  })

  if (!mounted) return null

  if (isLoading)
    return (
      <div className="animate-pulse p-4">
        <div className="h-6 w-32 bg-zinc-200 dark:bg-zinc-800 rounded mb-4"></div>
        <div className="h-4 w-full bg-zinc-200 dark:bg-zinc-800 rounded mb-2"></div>
        <div className="h-4 w-40 bg-zinc-200 dark:bg-zinc-800 rounded"></div>
      </div>
    )

  if (error)
    return (
      <div className="text-red-500 text-sm">
        Error loading wallet info
      </div>
    )

  return (
    <div className="space-y-5">
      
      {/* Header */}
      <div>
        <h1 className="text-xl font-semibold text-zinc-900 dark:text-white">
          Wallet
        </h1>

        <p className="text-sm text-zinc-500">
          Connected account
        </p>
      </div>

      {/* Address Card */}
      <div className="bg-zinc-100 dark:bg-zinc-800 rounded-2xl p-4 border border-zinc-200 dark:border-zinc-700">
        
        <p className="text-xs uppercase tracking-wide text-zinc-500 mb-2">
          Address
        </p>

        <p className="text-sm font-mono break-all text-zinc-800 dark:text-zinc-200">
          {address}
        </p>
      </div>

      {/* Balance Card */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-5 text-white shadow-lg">
        
        <p className="text-sm opacity-80 mb-1">
          Total Balance
        </p>

        <h2 className="text-3xl font-bold">
          {Number(data?.formatted).toFixed(4)}
        </h2>

        <p className="text-sm opacity-80 mt-1">
          {data?.symbol}
        </p>
      </div>
    </div>
  )
}