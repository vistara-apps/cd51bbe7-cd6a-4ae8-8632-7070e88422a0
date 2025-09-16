'use client'

import { ReactNode } from 'react'
import { Button } from '@/components/ui/button'
import { Home, Trophy, User, Settings, Zap } from 'lucide-react'

interface AppShellProps {
  children: ReactNode
  currentTab: string
  onTabChange: (tab: string) => void
}

export function AppShell({ children, currentTab, onTabChange }: AppShellProps) {
  const tabs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'challenges', label: 'Challenges', icon: Zap },
    { id: 'leaderboard', label: 'Leaderboard', icon: Trophy },
    { id: 'profile', label: 'Profile', icon: User },
  ]

  return (
    <div className="min-h-screen bg-bg text-text">
      {/* Header */}
      <header className="border-b border-border/20 px-4 py-3">
        <div className="flex items-center justify-between max-w-screen-lg mx-auto">
          <h1 className="text-xl font-bold text-accent">PromptArena</h1>
          <p className="text-sm text-muted-foreground">Master AI Prompt Engineering</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-screen-lg mx-auto px-4 py-6">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-surface border-t border-border/20 px-4 py-2">
        <div className="flex justify-around max-w-screen-lg mx-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon
            const isActive = currentTab === tab.id

            return (
              <Button
                key={tab.id}
                variant={isActive ? 'default' : 'ghost'}
                size="sm"
                onClick={() => onTabChange(tab.id)}
                className="flex flex-col items-center gap-1 h-auto py-2 px-3"
              >
                <Icon className="w-5 h-5" />
                <span className="text-xs">{tab.label}</span>
              </Button>
            )
          })}
        </div>
      </nav>

      {/* Bottom padding to account for fixed nav */}
      <div className="pb-20" />
    </div>
  )
}

