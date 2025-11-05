'use client'

import { useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkMath from 'remark-math'
import rehypeKatex from 'rehype-katex'
import 'katex/dist/katex.min.css'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

interface MessageBubbleProps {
  message: Message
  onAddFavorite: (messageId: string) => void
}

export default function MessageBubble({ message, onAddFavorite }: MessageBubbleProps) {
  const [copied, setCopied] = useState(false)
  const [favorited, setFavorited] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(message.content)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleFavorite = () => {
    onAddFavorite(message.id)
    setFavorited(true)
  }

  const isUser = message.role === 'user'

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} animate-fadeIn`}>
      <div
        className={`max-w-[85%] rounded-2xl px-4 py-3 ${
          isUser
            ? 'bg-gradient-to-r from-primary to-secondary text-white'
            : 'bg-white dark:bg-gray-800 shadow-md border border-gray-100 dark:border-gray-700'
        }`}
      >
        {!isUser && (
          <div className="flex items-center mb-2 space-x-2">
            <div className="w-6 h-6 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
              <span className="text-white text-xs">⚡</span>
            </div>
            <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
              Xpert
            </span>
          </div>
        )}
        <div className={`prose prose-sm max-w-none ${isUser ? 'text-white' : 'dark:prose-invert'}`}>
          <ReactMarkdown
            remarkPlugins={[remarkMath]}
            rehypePlugins={[rehypeKatex]}
            components={{
              p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
              ul: ({ children }) => <ul className="mb-2 list-disc pl-5">{children}</ul>,
              ol: ({ children }) => <ol className="mb-2 list-decimal pl-5">{children}</ol>,
              li: ({ children }) => <li className="mb-1">{children}</li>,
              strong: ({ children }) => <strong className="font-bold">{children}</strong>,
              code: ({ children }) => (
                <code className="bg-gray-100 dark:bg-gray-700 px-1 py-0.5 rounded text-sm">
                  {children}
                </code>
              ),
            }}
          >
            {message.content}
          </ReactMarkdown>
        </div>
        {!isUser && (
          <div className="flex items-center justify-end space-x-2 mt-3 pt-2 border-t border-gray-100 dark:border-gray-700">
            <button
              onClick={handleCopy}
              className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              title="Copy to clipboard"
            >
              {copied ? (
                <span className="text-xs text-green-600">✓ Copied</span>
              ) : (
                <span className="text-gray-500 dark:text-gray-400">📋</span>
              )}
            </button>
            <button
              onClick={handleFavorite}
              className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              title="Add to favorites"
              disabled={favorited}
            >
              <span className={favorited ? 'text-yellow-500' : 'text-gray-500 dark:text-gray-400'}>
                {favorited ? '⭐' : '☆'}
              </span>
            </button>
          </div>
        )}
        <div className="text-xs opacity-60 mt-2">
          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
    </div>
  )
}
