'use client'

import { ChallengeCard as ChallengeCardType } from '@/types'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Clock, Users, Trophy, Tag } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'

interface ChallengeCardProps {
  challenge: ChallengeCardType
  onStartChallenge: (challengeId: string) => void
}

export function ChallengeCard({ challenge, onStartChallenge }: ChallengeCardProps) {
  const isActive = challenge.status === 'active'
  const isUpcoming = challenge.status === 'upcoming'
  const timeLeft = formatDistanceToNow(challenge.endTime, { addSuffix: true })

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg">{challenge.prompt.text}</CardTitle>
            <CardDescription className="mt-2">
              {challenge.prompt.category} • {challenge.prompt.difficulty}
            </CardDescription>
          </div>
          <Badge variant={isActive ? 'default' : isUpcoming ? 'secondary' : 'outline'}>
            {challenge.status}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="flex flex-wrap gap-1">
          {challenge.prompt.tags.map((tag) => (
            <Badge key={tag} variant="outline" className="text-xs">
              <Tag className="w-3 h-3 mr-1" />
              {tag}
            </Badge>
          ))}
        </div>

        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            {challenge.type === 'timed' ? timeLeft : 'Untimed'}
          </div>
          <div className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            {challenge.participantCount} participants
          </div>
        </div>

        {challenge.prize && (
          <div className="flex items-center gap-2 text-sm">
            <Trophy className="w-4 h-4 text-yellow-500" />
            <span>Prize: {challenge.prize}</span>
          </div>
        )}

        <Button
          onClick={() => onStartChallenge(challenge.challengeId)}
          disabled={!isActive}
          className="w-full"
        >
          {isActive ? 'Start Challenge' : isUpcoming ? 'Coming Soon' : 'Completed'}
        </Button>
      </CardContent>
    </Card>
  )
}

