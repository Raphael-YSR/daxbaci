import { notFound } from "next/navigation"
import { TradeCard } from "@/components/trade-card"
import { MonthHeader } from "@/components/month-header"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

interface MonthPageProps {
  params: {
    slug: string
  }
}

// September trade data based on provided information
const septemberTrades = [
  {
    id: "1",
    pair: "CADJPY",
    result: "WIN",
    rr: "+3.2",
    postedDate: "Sep 28",
    openDate: "Sep 28",
    closeDate: "Sep 29",
  },
  {
    id: "2",
    pair: "CADCHF",
    result: "LOSS",
    rr: "-1.0",
    postedDate: "Sep 28",
    openDate: "Sep 29",
    closeDate: "Sep 30",
  },
  {
    id: "3",
    pair: "AUDCHF",
    result: "LOSS",
    rr: "-1.0",
    postedDate: "Sep 29",
    openDate: "Sep 29",
    closeDate: "Sep 30",
  },
  {
    id: "4",
    pair: "EURJPY",
    result: "WIN",
    rr: "+2.8",
    postedDate: "Sep 30",
    openDate: "Sep 30",
    closeDate: "Oct 1",
  },
  {
    id: "5",
    pair: "EURNZD",
    result: "LOSS",
    rr: "-1.0",
    postedDate: "Sep 30",
    openDate: "Sep 30",
    closeDate: "Oct 1",
  },
  {
    id: "6",
    pair: "NZDCAD",
    result: "WIN",
    rr: "+1.8",
    postedDate: "Oct 1",
    openDate: "Oct 1",
    closeDate: "Oct 2",
  },
  {
    id: "7",
    pair: "NZDJPY",
    result: "WIN",
    rr: "+2.1",
    postedDate: "Oct 1",
    openDate: "Oct 1",
    closeDate: "Oct 2",
  },
  {
    id: "8",
    pair: "EURAUD",
    result: "WIN",
    rr: "+1.5",
    postedDate: "Oct 1",
    openDate: "Oct 1",
    closeDate: "Oct 2",
  },
  {
    id: "9",
    pair: "BTCUSD",
    result: "WIN",
    rr: "+4.2",
    postedDate: "Oct 2",
    openDate: "Oct 2",
    closeDate: "Oct 3",
  },
  {
    id: "10",
    pair: "AUDUSD",
    result: "WIN",
    rr: "+2.3",
    postedDate: "Oct 2",
    openDate: "Oct 2",
    closeDate: "Oct 3",
  },
  {
    id: "11",
    pair: "GBPCHF",
    result: "WIN",
    rr: "+3.1",
    postedDate: "Oct 3",
    openDate: "Oct 3",
    closeDate: "Oct 4",
  },
  {
    id: "12",
    pair: "EURCHF",
    result: "PENDING",
    rr: "TBD",
    postedDate: "Oct 4",
    openDate: "Oct 4",
    closeDate: "TBD",
  },
]

const monthData = {
  september: {
    name: "SEPTEMBER",
    year: "2025",
    trades: septemberTrades,
    stats: {
      totalTrades: 12,
      wins: 8,
      expenses: 4,
      finalPnl: "+15.2 RR",
    },
  },
}

export default function MonthPage({ params }: MonthPageProps) {
  const { slug } = params

  const currentMonth = monthData[slug as keyof typeof monthData]

  if (!currentMonth) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="container mx-auto px-6 py-8">
        {/* Back Navigation */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm uppercase tracking-wide">BACK TO OVERVIEW</span>
        </Link>

        {/* Month Header with Stats */}
        <MonthHeader month={currentMonth.name} year={currentMonth.year} stats={currentMonth.stats} />

        {/* Trade Cards */}
        <div className="space-y-4 max-w-2xl mx-auto">
          {currentMonth.trades.map((trade) => (
            <TradeCard
              key={trade.id}
              id={trade.id}
              pair={trade.pair}
              result={trade.result}
              rr={trade.rr}
              postedDate={trade.postedDate}
              openDate={trade.openDate}
              closeDate={trade.closeDate}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
