'use client'

export default function Header() {
  return (
    <header className="border-b border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center animate-pulse-slow">
                <span className="text-white text-xl font-bold">⚡</span>
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-accent rounded-full animate-float"></div>
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                PhysiXpert
              </h1>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                AI Science & Physics Mentor
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <span className="hidden sm:inline-block px-3 py-1 text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 rounded-full">
              🤖 AI Powered
            </span>
          </div>
        </div>
      </div>
    </header>
  )
}
