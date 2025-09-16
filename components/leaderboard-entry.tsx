'use client'

import { User } from '@/types'
import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Trophy, Medal, Award } from 'lucide-react'

interface LeaderboardEntryProps {
  user: User
  rank: number
}

export function LeaderboardEntry({ user, rank }: LeaderboardEntryProps) {
  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="w-5 h-5 text-yellow-500" />
      case 2:
        return <Medal className="w-5 h-5 text-gray-400" />
      case 3:
        return <Award className="w-5 h-5 text-amber-600" />
      default:
        return <span className="text-lg font-bold text-muted-foreground">#{rank}</span>
    }
  }

  const getRankColor = (rank: number) => {
    switch (rank) {
      case 1:
        return 'bg-yellow-500/10 border-yellow-500/20'
      case 2:
        return 'bg-gray-400/10 border-gray-400/20'
      case 3:
        return 'bg-amber-600/10 border-amber-600/20'
      default:
        return ''
    }
  }

  return (
    <Card className={`transition-all hover:shadow-md ${getRankColor(rank)}`}>
      <CardContent className="flex items-center gap-4 p-4">
        <div className="flex items-center justify-center w-8">
          {getRankIcon(rank)}
        </div>

        <Avatar className="w-10 h-10">
          <AvatarImage src={user.profilePicUrl} alt={user.username} />
          <AvatarFallback>{user.username.charAt(0).toUpperCase()}</AvatarFallback>
        </Avatar>

        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold">{user.username}</h3>
            {user.achievements.length > 0 && (
              <Badge variant="secondary" className="text-xs">
                {user.achievements.length} badges
              </Badge>
            )}
          </div>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span>{user.leaderboardStats.totalScore} pts</span>
            <span>{user.leaderboardStats.challengesCompleted} challenges</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

