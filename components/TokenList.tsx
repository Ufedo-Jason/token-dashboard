'use client'

import TokenCard from './TokenCard'
import { tokens } from '../lib/tokens'

export default function TokenList() {
  return (
    <div className="grid gap-4">
      {tokens.map((token) => (
        <TokenCard
          key={token.address}
          tokenAddress={token.address as `0x${string}`}
        />
      ))}
    </div>
  )
}