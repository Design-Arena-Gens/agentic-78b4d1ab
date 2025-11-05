'use client'

import { useState } from 'react'
import ChatInterface from './components/ChatInterface'
import Header from './components/Header'

export default function Home() {
  const [favorites, setFavorites] = useState<string[]>([])

  const handleAddFavorite = (messageId: string) => {
    setFavorites(prev => [...prev, messageId])
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <Header />
      <ChatInterface onAddFavorite={handleAddFavorite} />
    </main>
  )
}
