interface TradeHeaderProps {
  pair: string
  result: "WIN" | "LOSS" | "PENDING"
  rr: string
  postedDate: string
  openDate: string
  closeDate: string
}

export function TradeHeader({ pair, result, rr, postedDate, openDate, closeDate }: TradeHeaderProps) {
  const getResultColor = () => {
    switch (result) {
      case "WIN":
        return "text-green-400"
      case "LOSS":
        return "text-red-400"
      default:
        return "text-yellow-400"
    }
  }

  const getRRColor = () => {
    if (rr.startsWith("+")) return "text-green-400"
    if (rr.startsWith("-")) return "text-red-400"
    return "text-yellow-400"
  }

  return (
    <div className="text-center">
      {/* Main Trade Info */}
      <div className="mb-6">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-2">${pair}</h1>
        <div className="flex items-center justify-center gap-4">
          <span className={`text-xl font-bold ${getRRColor()}`}>{rr} RR</span>
          <span className="text-gray-500">•</span>
          <span className={`text-xl font-medium uppercase tracking-wide ${getResultColor()}`}>{result}</span>
        </div>
      </div>

      {/* Date Information Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
        <div className="bg-gray-900/50 rounded-lg p-4 border border-gray-800">
          <p className="text-gray-400 text-sm uppercase tracking-wide mb-1">DATE POSTED</p>
          <p className="font-medium">{postedDate}</p>
        </div>

        <div className="bg-gray-900/50 rounded-lg p-4 border border-gray-800">
          <p className="text-gray-400 text-sm uppercase tracking-wide mb-1">TRADE OPENED</p>
          <p className="font-medium">{openDate}</p>
        </div>

        <div className="bg-gray-900/50 rounded-lg p-4 border border-gray-800">
          <p className="text-gray-400 text-sm uppercase tracking-wide mb-1">TRADE CLOSED</p>
          <p className="font-medium">{closeDate}</p>
        </div>
      </div>
    </div>
  )
}
