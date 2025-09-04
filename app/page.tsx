import { MonthCard } from "@/components/month-card"

const months = [
  { name: "SEPTEMBER", year: "2025", trades: 12, wins: 8, expenses: 4, pnl: "+15.2 RR" },
  { name: "AUGUST", year: "2025", trades: 0, wins: 0, expenses: 0, pnl: "0 RR" },
  { name: "JULY", year: "2025", trades: 0, wins: 0, expenses: 0, pnl: "0 RR" },
  { name: "JUNE", year: "2025", trades: 0, wins: 0, expenses: 0, pnl: "0 RR" },
  { name: "MAY", year: "2025", trades: 0, wins: 0, expenses: 0, pnl: "0 RR" },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <div className="container mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">DAX BACI 🧑‍🍳</h1>
          <p className="text-xl md:text-2xl text-gray-300 font-medium">2025 PUBLIC TRADES</p>
        </div>

        {/* Month Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {months.map((month) => (
            <MonthCard
              key={`${month.name}-${month.year}`}
              month={month.name}
              year={month.year}
              trades={month.trades}
              wins={month.wins}
              expenses={month.expenses}
              pnl={month.pnl}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
