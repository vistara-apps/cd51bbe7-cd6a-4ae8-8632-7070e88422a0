'use client'

import { useState, useEffect } from 'react'
import { AppShell } from '@/components/app-shell'
import { HomeScreen } from '@/components/screens/home-screen'
import { ChallengesScreen } from '@/components/screens/challenges-screen'
import { LeaderboardScreen } from '@/components/screens/leaderboard-screen'
import { ProfileScreen } from '@/components/screens/profile-screen'
import { ChallengeSubmissionScreen } from '@/components/screens/challenge-submission-screen'
import { SubmissionReviewScreen } from '@/components/screens/submission-review-screen'
import { User } from '@/types'

type AppState = 'home' | 'challenges' | 'leaderboard' | 'profile' | 'challenge-submission' | 'submission-review'

export default function Home() {
  const [currentState, setCurrentState] = useState<AppState>('home')
  const [currentTab, setCurrentTab] = useState('home')
  const [user, setUser] = useState<User | null>(null)
  const [selectedChallengeId, setSelectedChallengeId] = useState<string | null>(null)
  const [selectedSubmissionId, setSelectedSubmissionId] = useState<string | null>(null)

  // Mock user data for development
  useEffect(() => {
    // In a real app, this would come from Farcaster authentication
    setUser({
      userId: 'user-1',
      farcasterId: '12345',
      username: 'testuser',
      profilePicUrl: '',
      achievements: ['first-challenge', 'high-scorer'],
      leaderboardStats: {
        totalScore: 1250,
        challengesCompleted: 8,
        rank: 1
      },
      createdAt: new Date(),
      updatedAt: new Date()
    })
  }, [])

  const handleTabChange = (tab: string) => {
    setCurrentTab(tab)
    setCurrentState(tab as AppState)
  }

  const handleStartChallenge = (challengeId: string) => {
    setSelectedChallengeId(challengeId)
    setCurrentState('challenge-submission')
  }

  const handleReviewSubmission = (submissionId: string) => {
    setSelectedSubmissionId(submissionId)
    setCurrentState('submission-review')
  }

  const handleBackToChallenges = () => {
    setCurrentState('challenges')
    setSelectedChallengeId(null)
    setSelectedSubmissionId(null)
  }

  const renderCurrentScreen = () => {
    switch (currentState) {
      case 'home':
        return <HomeScreen user={user} onStartChallenge={handleStartChallenge} />
      case 'challenges':
        return <ChallengesScreen onStartChallenge={handleStartChallenge} />
      case 'leaderboard':
        return <LeaderboardScreen />
      case 'profile':
        return <ProfileScreen user={user} />
      case 'challenge-submission':
        return selectedChallengeId ? (
          <ChallengeSubmissionScreen
            challengeId={selectedChallengeId}
            user={user}
            onBack={handleBackToChallenges}
          />
        ) : null
      case 'submission-review':
        return selectedSubmissionId ? (
          <SubmissionReviewScreen
            submissionId={selectedSubmissionId}
            user={user}
            onBack={handleBackToChallenges}
          />
        ) : null
      default:
        return <HomeScreen user={user} onStartChallenge={handleStartChallenge} />
    }
  }

  return (
    <AppShell currentTab={currentTab} onTabChange={handleTabChange}>
      {renderCurrentScreen()}
    </AppShell>
  )
}

