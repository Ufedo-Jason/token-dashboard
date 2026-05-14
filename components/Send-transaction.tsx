'use client';
import * as React from 'react'
import { useSendTransaction } from 'wagmi'
import { parseEther } from 'viem'

export function SendTransaction() {
  const { data: hash, sendTransaction, isPending } = useSendTransaction()

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const formData = new FormData(e.target as HTMLFormElement)
    const to = formData.get('address') as `0x${string}`
    const value = formData.get('value') as string

    sendTransaction({ to, value: parseEther(value) })
  }

  return (
    <div className="w-full max-w-md mx-auto bg-white dark:bg-zinc-900 shadow-xl rounded-2xl p-6 border border-zinc-200 dark:border-zinc-800">
      
      <h2 className="text-xl font-semibold mb-4 text-zinc-800 dark:text-white">
        Send ETH
      </h2>

      <form onSubmit={submit} className="flex flex-col gap-4">

        {/* Address Input */}
        <input
          name="address"
          placeholder="Recipient address (0x...)"
          required
          className="w-full px-4 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-sm text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* Amount Input */}
        <input
          name="value"
          placeholder="Amount (ETH)"
          required
          className="w-full px-4 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-sm text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* Button */}
        <button
          type="submit"
          disabled={isPending}
          className="w-full py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isPending ? 'Sending...' : 'Send'}
        </button>

        {/* Transaction Hash */}
        {hash && (
          <div className="mt-3 text-xs text-green-600 break-all">
            ✅ Tx Hash:
            <span className="block">{hash}</span>
          </div>
        )}

      </form>
    </div>
  )
}