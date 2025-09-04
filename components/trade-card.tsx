"use client"

import { Card } from "@/components/ui/card"
import { useRouter } from "next/navigation"

interface TradeCardProps {
  id: string
  pair: string
  result: "WIN" | "LOSS" | "PENDING"
  rr: string
  postedDate: string
  openDate: string
  closeDate: string
}

export function TradeCard({ id, pair, result, rr, postedDate, openDate, closeDate }: TradeCardProps) {
  const router = useRouter()

  const handleClick = () => {
    if (result !== "PENDING") {
      router.push(`/trade/${id}`)
    }
  }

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
    <Card
      className={`bg-gray-900/50 border-gray-800 hover:border-purple-500/50 transition-all duration-300 ${
        result !== "PENDING" ? "cursor-pointer hover:bg-gray-900/70" : "opacity-75"
      }`}
      onClick={handleClick}
    >
      <div className="p-6">
        <div className="flex items-center justify-between">
          {/* Left side - Dates and RR */}
          <div className="space-y-2">
            <div className="text-sm text-gray-400 uppercase tracking-wide">
              <span>POSTED: {postedDate}</span>
            </div>
            <div className="text-sm text-gray-400 uppercase tracking-wide">
              <span>OPENED: {openDate}</span>
            </div>
            <div className="text-sm text-gray-400 uppercase tracking-wide">
              <span>CLOSED: {closeDate}</span>
            </div>
            <div className="pt-2">
              <span className={`text-lg font-bold ${getRRColor()}`}>{rr}</span>
              <span className="text-gray-500 ml-1">RR</span>
            </div>
          </div>

          {/* Right side - Trading Pair (larger and bolder) */}
          <div className="text-right">
            <h3 className="text-3xl font-bold tracking-tight mb-2">${pair}</h3>
            <span className={`text-sm font-medium uppercase tracking-wide ${getResultColor()}`}>{result}</span>
          </div>
        </div>
      </div>
    </Card>
  )
}
