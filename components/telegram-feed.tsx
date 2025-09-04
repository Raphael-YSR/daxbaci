"use client"

import { TelegramPostEmbed } from "./telegram-post-embed"

interface TelegramFeedProps {
  postIds: string[]
  title?: string
}

export function TelegramFeed({ postIds, title = "TRADE PROGRESSION" }: TelegramFeedProps) {
  if (postIds.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-500 text-lg mb-4">No trade updates available</div>
        <div className="text-gray-600 text-sm">Check back later for trade progression updates</div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-xl font-bold mb-6 text-center uppercase tracking-wide text-purple-400">{title}</h2>

      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between text-xs text-gray-500 mb-2">
          <span>TRADE CALL</span>
          <span>UPDATES</span>
          <span>TRADE CLOSE</span>
        </div>
        <div className="w-full bg-gray-800 rounded-full h-2">
          <div className="bg-gradient-to-r from-purple-600 to-purple-400 h-2 rounded-full w-full"></div>
        </div>
        <div className="text-center text-xs text-gray-500 mt-2">{postIds.length} TOTAL UPDATES</div>
      </div>

      {/* Telegram Posts */}
      <div className="space-y-6">
        {postIds.map((postId, index) => (
          <TelegramPostEmbed key={postId} postId={postId} index={index + 1} total={postIds.length} />
        ))}
      </div>
    </div>
  )
}
