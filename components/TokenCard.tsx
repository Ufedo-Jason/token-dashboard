'use client'

import { useAccount, useReadContract } from 'wagmi'
import { formatUnits } from 'viem'
import { erc20Abi } from '../lib/abi'

type Props = {
  tokenAddress: `0x${string}`
}

export default function TokenCard({ tokenAddress }: Props) {
  const { address } = useAccount()

  // Read balance
  const { data: balance } = useReadContract({
    address: tokenAddress,
    abi: erc20Abi,
    functionName: 'balanceOf',
    args: [address!],
  })

  // Read symbol
  const { data: symbol } = useReadContract({
    address: tokenAddress,
    abi: erc20Abi,
    functionName: 'symbol',
  })

  // Read decimals
  const { data: decimals } = useReadContract({
    address: tokenAddress,
    abi: erc20Abi,
    functionName: 'decimals',
  })

  const formattedBalance =
    balance && decimals
      ? formatUnits(balance, decimals)
      : '0'

  return (
    <div className="bg-white dark:bg-zinc-900 p-4 rounded-2xl shadow border border-zinc-200 dark:border-zinc-800">
      <h2 className="text-lg font-semibold text-zinc-800 dark:text-white">
        {symbol}
      </h2>

      <p className="text-zinc-600 dark:text-zinc-300 mt-2">
        {formattedBalance}
      </p>
    </div>
  )
}