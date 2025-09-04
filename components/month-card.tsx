"use client"

import { Card } from "@/components/ui/card"
import { useRouter } from "next/navigation"

interface MonthCardProps {
  month: string
  year: string
  trades: number
  wins: number
  expenses: number
  pnl: string
}

export function MonthCard({ month, year, trades, wins, expenses, pnl }: MonthCardProps) {
  const router = useRouter()

  const handleClick = () => {
    if (trades > 0) {
      router.push(`/month/${month.toLowerCase()}`)
    }
  }

  const isProfitable = pnl.startsWith("+")
  const hasLoss = expenses > 0

  return (
    <Card
      className={`relative overflow-hidden border-0 cursor-pointer transition-all duration-300 hover:scale-105 ${
        trades > 0 ? "hover:shadow-2xl" : "opacity-50 cursor-not-allowed"
      }`}
      onClick={handleClick}
    >
      {/* Purple gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-purple-700 to-purple-900" />

      {/* Content overlay */}
      <div className="relative z-10 p-8 text-white">
        {/* Month and Year */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold tracking-wide uppercase">{month}</h2>
          <p className="text-purple-200 text-sm font-medium">{year}</p>
        </div>

        {/* Stats Grid */}
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-purple-200 text-sm uppercase tracking-wide">TRADES TAKEN</span>
            <span className="font-bold text-lg">{trades}</span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-purple-200 text-sm uppercase tracking-wide">WINS</span>
            <span className="font-bold text-lg text-green-400">{wins}</span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-purple-200 text-sm uppercase tracking-wide">EXPENSES</span>
            <span className={`font-bold text-lg ${hasLoss ? "text-red-400" : "text-white"}`}>{expenses}</span>
          </div>

          <div className="flex justify-between items-center pt-2 border-t border-purple-400/30">
            <span className="text-purple-200 text-sm uppercase tracking-wide font-medium">FINAL PNL</span>
            <span
              className={`font-bold text-xl ${
                isProfitable ? "text-green-400" : pnl === "0 RR" ? "text-white" : "text-red-400"
              }`}
            >
              {pnl}
            </span>
          </div>
        </div>

        {/* Active indicator for September */}
        {trades > 0 && (
          <div className="absolute top-4 right-4">
            <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
          </div>
        )}
      </div>
    </Card>
  )
}
