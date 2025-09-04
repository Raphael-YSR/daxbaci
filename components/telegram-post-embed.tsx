"use client"

import { useEffect, useRef, useState } from "react"
import { ExternalLink, MessageCircle } from "lucide-react"

interface TelegramPostEmbedProps {
  postId: string
  index: number
  total: number
}

export function TelegramPostEmbed({ postId, index, total }: TelegramPostEmbedProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    if (containerRef.current) {
      // Clear any existing content
      containerRef.current.innerHTML = ""
      setIsLoading(true)
      setHasError(false)

      // Create and append the Telegram script
      const script = document.createElement("script")
      script.async = true
      script.src = "https://telegram.org/js/telegram-widget.js?22"
      script.setAttribute("data-telegram-post", `thedaxbrand/${postId}`)
      script.setAttribute("data-width", "100%")
      script.setAttribute("data-userpic", "false")
      script.setAttribute("data-color", "343638")
      script.setAttribute("data-dark", "1")

      script.onload = () => {
        setTimeout(() => {
          setIsLoading(false)
        }, 2000) // Give Telegram widget time to render
      }

      script.onerror = () => {
        setHasError(true)
        setIsLoading(false)
      }

      containerRef.current.appendChild(script)

      // Cleanup timeout for loading state
      const timeout = setTimeout(() => {
        setIsLoading(false)
      }, 10000) // 10 second timeout

      return () => {
        clearTimeout(timeout)
      }
    }
  }, [postId])

  const telegramUrl = `https://t.me/thedaxbrand/${postId}`

  return (
    <div className="relative">
      {/* Post Counter */}
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm text-gray-500 uppercase tracking-wide">
          UPDATE {index} OF {total}
        </span>
        <a
          href={telegramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-purple-400 hover:text-purple-300 transition-colors flex items-center gap-1"
        >
          <ExternalLink className="w-3 h-3" />
          t.me/thedaxbrand/{postId}
        </a>
      </div>

      {/* Telegram Embed Container */}
      <div className="bg-gray-900/30 rounded-lg border border-gray-800 overflow-hidden">
        {isLoading && (
          <div className="p-8 flex flex-col items-center justify-center min-h-[200px]">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-400 mb-4"></div>
            <div className="text-gray-500 text-sm">Loading Telegram post...</div>
          </div>
        )}

        {hasError && (
          <div className="p-8 flex flex-col items-center justify-center min-h-[200px]">
            <MessageCircle className="w-12 h-12 text-gray-600 mb-4" />
            <div className="text-gray-500 text-sm mb-4 text-center">Unable to load Telegram post</div>
            <a
              href={telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white text-sm rounded-lg transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              VIEW ON TELEGRAM
            </a>
          </div>
        )}

        {/* Telegram Widget Container */}
        <div
          ref={containerRef}
          className={`${isLoading || hasError ? "hidden" : "block"} p-4`}
          style={{ minHeight: isLoading || hasError ? "0" : "200px" }}
        />
      </div>
    </div>
  )
}
