import { prisma } from './index'
import { Challenge, ChallengeCard } from '@/types'

export async function getActiveChallenges(): Promise<Challenge[]> {
  const challenges = await prisma.challenge.findMany({
    where: {
      status: 'active',
      endTime: {
        gt: new Date()
      }
    },
    include: {
      prompt: true,
      _count: {
        select: { submissions: true }
      }
    },
    orderBy: { startTime: 'asc' }
  })

  return challenges.map(challenge => ({
    ...challenge,
    scoringRubric: JSON.parse(challenge.scoringRubric),
    participantCount: challenge._count.submissions
  }))
}

export async function getChallengeById(challengeId: string): Promise<Challenge | null> {
  const challenge = await prisma.challenge.findUnique({
    where: { challengeId },
    include: {
      prompt: true,
      _count: {
        select: { submissions: true }
      }
    }
  })

  if (!challenge) return null

  return {
    ...challenge,
    scoringRubric: JSON.parse(challenge.scoringRubric),
    participantCount: challenge._count.submissions
  }
}

export async function createChallenge(challengeData: Omit<Challenge, 'createdAt' | 'updatedAt'>): Promise<Challenge> {
  const challenge = await prisma.challenge.create({
    data: {
      ...challengeData,
      scoringRubric: JSON.stringify(challengeData.scoringRubric)
    }
  })

  return {
    ...challenge,
    scoringRubric: JSON.parse(challenge.scoringRubric)
  }
}

export async function updateChallengeStatus(challengeId: string, status: string): Promise<Challenge> {
  const challenge = await prisma.challenge.update({
    where: { challengeId },
    data: { status }
  })

  return {
    ...challenge,
    scoringRubric: JSON.parse(challenge.scoringRubric)
  }
}

export async function getChallengeCards(): Promise<ChallengeCard[]> {
  const challenges = await prisma.challenge.findMany({
    where: {
      endTime: {
        gt: new Date()
      }
    },
    include: {
      prompt: true,
      _count: {
        select: { submissions: true }
      }
    },
    orderBy: { startTime: 'asc' }
  })

  return challenges.map(challenge => ({
    challengeId: challenge.challengeId,
    prompt: {
      ...challenge.prompt,
      tags: JSON.parse(challenge.prompt.tags)
    },
    startTime: challenge.startTime,
    endTime: challenge.endTime,
    type: challenge.type as 'timed' | 'untimed',
    status: challenge.status as 'active' | 'completed' | 'upcoming',
    participantCount: challenge._count.submissions,
    prize: challenge.prize || undefined
  }))
}

