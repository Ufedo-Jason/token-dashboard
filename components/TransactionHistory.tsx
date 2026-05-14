export default function TransactionHistory() {
  const transactions = [
    {
      hash: '0x1234...abcd',
      type: 'Send',
      amount: '0.5 ETH',
      status: 'Success',
    },
    {
      hash: '0xabcd...7890',
      type: 'Receive',
      amount: '100 ANV',
      status: 'Success',
    },
  ]

  return (
    <div className="bg-white dark:bg-zinc-900 rounded-2xl p-6 shadow mt-6">
      <h2 className="text-xl font-semibold mb-4 text-zinc-800 dark:text-white">
        Recent Transactions
      </h2>

      <div className="space-y-4">
        {transactions.map((tx, index) => (
          <div
            key={index}
            className="flex justify-between items-center border-b border-zinc-200 dark:border-zinc-800 pb-3"
          >
            <div>
              <p className="font-medium text-zinc-800 dark:text-white">
                {tx.type}
              </p>

              <p className="text-sm text-zinc-500">
                {tx.hash}
              </p>
            </div>

            <div className="text-right">
              <p className="font-medium text-zinc-800 dark:text-white">
                {tx.amount}
              </p>

              <p className="text-sm text-green-500">
                {tx.status}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}