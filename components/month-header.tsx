interface MonthHeaderProps {
  month: string
  year: string
  stats: {
    totalTrades: number
    wins: number
    expenses: number
    finalPnl: string
  }
}

export function MonthHeader({ month, year, stats }: MonthHeaderProps) {
  const isProfitable = stats.finalPnl.startsWith("+")

  return (
    <div className="text-center mb-12">
      {/* Month Title */}
      <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-2 uppercase">
        {month} {year}
      </h1>
      <p className="text-purple-400 text-lg mb-8 uppercase tracking-wide">TRADING PERFORMANCE</p>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
        <div className="bg-gray-900/50 rounded-lg p-4 border border-gray-800">
          <p className="text-gray-400 text-sm uppercase tracking-wide mb-1">TRADES TAKEN</p>
          <p className="text-2xl font-bold">{stats.totalTrades}</p>
        </div>

        <div className="bg-gray-900/50 rounded-lg p-4 border border-gray-800">
          <p className="text-gray-400 text-sm uppercase tracking-wide mb-1">WINS</p>
          <p className="text-2xl font-bold text-green-400">{stats.wins}</p>
        </div>

        <div className="bg-gray-900/50 rounded-lg p-4 border border-gray-800">
          <p className="text-gray-400 text-sm uppercase tracking-wide mb-1">EXPENSES</p>
          <p className="text-2xl font-bold text-red-400">{stats.expenses}</p>
        </div>

        <div className="bg-gray-900/50 rounded-lg p-4 border border-gray-800">
          <p className="text-gray-400 text-sm uppercase tracking-wide mb-1">FINAL PNL</p>
          <p className={`text-2xl font-bold ${isProfitable ? "text-green-400" : "text-red-400"}`}>{stats.finalPnl}</p>
        </div>
      </div>
    </div>
  )
}
