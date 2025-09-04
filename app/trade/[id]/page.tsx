import { notFound } from "next/navigation"
import { TradeHeader } from "@/components/trade-header"
import { TelegramFeed } from "@/components/telegram-feed"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

interface TradePageProps {
  params: {
    id: string
  }
}

// Trade data with Telegram post IDs from the provided data
const tradeData = {
  "1": {
    pair: "CADJPY",
    result: "WIN",
    rr: "+3.2",
    postedDate: "Sep 28, 2025",
    openDate: "Sep 28, 2025",
    closeDate: "Sep 29, 2025",
    telegramPosts: ["2615", "2617", "2619", "2626", "2627", "2629", "2633"],
  },
  "2": {
    pair: "CADCHF",
    result: "LOSS",
    rr: "-1.0",
    postedDate: "Sep 28, 2025",
    openDate: "Sep 29, 2025",
    closeDate: "Sep 30, 2025",
    telegramPosts: ["2616", "2650", "2687", "2732", "2782", "2796", "2838", "2852", "2853"],
  },
  "3": {
    pair: "AUDCHF",
    result: "LOSS",
    rr: "-1.0",
    postedDate: "Sep 29, 2025",
    openDate: "Sep 29, 2025",
    closeDate: "Sep 30, 2025",
    telegramPosts: ["2618", "2651", "2733", "2783", "2836", "2837", "2844"],
  },
  "4": {
    pair: "EURJPY",
    result: "WIN",
    rr: "+2.8",
    postedDate: "Sep 30, 2025",
    openDate: "Sep 30, 2025",
    closeDate: "Oct 1, 2025",
    telegramPosts: [
      "2654",
      "2656",
      "2659",
      "2664",
      "2666",
      "2689",
      "2690",
      "2691",
      "2693",
      "2704",
      "2706",
      "2713",
      "2728",
      "2729",
      "2734",
      "2738",
      "2739",
      "2746",
      "2747",
      "2750",
      "2751",
      "2753",
      "2795",
      "2834",
    ],
  },
  "5": {
    pair: "EURNZD",
    result: "LOSS",
    rr: "-1.0",
    postedDate: "Sep 30, 2025",
    openDate: "Sep 30, 2025",
    closeDate: "Oct 1, 2025",
    telegramPosts: ["2658", "2661", "2663", "2666", "2690", "2691", "2705"],
  },
  "9": {
    pair: "BTCUSD",
    result: "WIN",
    rr: "+4.2",
    postedDate: "Oct 2, 2025",
    openDate: "Oct 2, 2025",
    closeDate: "Oct 3, 2025",
    telegramPosts: ["2863", "2865", "2866", "2867", "2868", "2869", "2871", "2872", "2877"],
  },
  "10": {
    pair: "AUDUSD",
    result: "WIN",
    rr: "+2.3",
    postedDate: "Oct 2, 2025",
    openDate: "Oct 2, 2025",
    closeDate: "Oct 3, 2025",
    telegramPosts: ["2885", "2896", "2911", "2939"],
  },
  "11": {
    pair: "GBPCHF",
    result: "WIN",
    rr: "+3.1",
    postedDate: "Oct 3, 2025",
    openDate: "Oct 3, 2025",
    closeDate: "Oct 4, 2025",
    telegramPosts: ["2910", "2925", "2928", "2936", "2943", "2951", "2954", "2956", "2958", "2965"],
  },
}

export default function TradePage({ params }: TradePageProps) {
  const { id } = params
  const trade = tradeData[id as keyof typeof tradeData]

  if (!trade) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Fixed Header */}
      <div className="sticky top-0 z-50 bg-black/95 backdrop-blur-sm border-b border-gray-800">
        <div className="container mx-auto px-6 py-4">
          {/* Back Navigation */}
          <Link
            href="/month/september"
            className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm uppercase tracking-wide">BACK TO SEPTEMBER</span>
          </Link>

          {/* Trade Header */}
          <TradeHeader
            pair={trade.pair}
            result={trade.result}
            rr={trade.rr}
            postedDate={trade.postedDate}
            openDate={trade.openDate}
            closeDate={trade.closeDate}
          />
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="container mx-auto px-6 py-8">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-xl font-bold mb-6 text-center uppercase tracking-wide text-purple-400">
            TRADE PROGRESSION
          </h2>

          {/* Telegram Posts */}
          <TelegramFeed postIds={trade.telegramPosts} />
        </div>
      </div>
    </div>
  )
}
