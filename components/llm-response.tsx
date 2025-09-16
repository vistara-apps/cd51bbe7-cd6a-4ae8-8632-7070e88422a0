'use client'

import { LLMResponse as LLMResponseType } from '@/types'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Brain, Star, MessageSquare } from 'lucide-react'

interface LLMResponseProps {
  response: LLMResponseType
  variant?: 'score' | 'feedback'
}

export function LLMResponse({ response, variant = 'score' }: LLMResponseProps) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-500'
    if (score >= 60) return 'text-yellow-500'
    return 'text-red-500'
  }

  const getScoreBgColor = (score: number) => {
    if (score >= 80) return 'bg-green-500'
    if (score >= 60) return 'bg-yellow-500'
    return 'bg-red-500'
  }

  if (variant === 'feedback') {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5" />
            AI Feedback
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm leading-relaxed">{response.feedback}</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Brain className="w-5 h-5" />
          AI Evaluation
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="text-center">
          <div className={`text-4xl font-bold ${getScoreColor(response.score)}`}>
            {response.score}/100
          </div>
          <div className="flex items-center justify-center gap-1 mt-2">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.round(response.score / 20)
                    ? 'text-yellow-500 fill-current'
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span>Creativity</span>
              <span className={getScoreColor(response.breakdown.creativity)}>
                {response.breakdown.creativity}/100
              </span>
            </div>
            <Progress
              value={response.breakdown.creativity}
              className="h-2"
            />
          </div>

          <div>
            <div className="flex justify-between text-sm mb-1">
              <span>Relevance</span>
              <span className={getScoreColor(response.breakdown.relevance)}>
                {response.breakdown.relevance}/100
              </span>
            </div>
            <Progress
              value={response.breakdown.relevance}
              className="h-2"
            />
          </div>

          <div>
            <div className="flex justify-between text-sm mb-1">
              <span>Adherence</span>
              <span className={getScoreColor(response.breakdown.adherence)}>
                {response.breakdown.adherence}/100
              </span>
            </div>
            <Progress
              value={response.breakdown.adherence}
              className="h-2"
            />
          </div>
        </div>

        <div className="pt-4 border-t">
          <h4 className="font-semibold mb-2">Feedback</h4>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {response.feedback}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}

