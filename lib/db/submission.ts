import { prisma } from './index'
import { Submission } from '@/types'

export async function getSubmissionsByChallenge(challengeId: string): Promise<Submission[]> {
  const submissions = await prisma.submission.findMany({
    where: { challengeId },
    include: {
      user: true,
      reviews: {
        include: {
          reviewer: true
        }
      }
    },
    orderBy: { createdAt: 'desc' }
  })

  return submissions.map(submission => ({
    ...submission,
    aiScore: JSON.parse(submission.aiScore),
    reviews: submission.reviews.map(review => ({
      ...review,
      createdAt: review.createdAt,
      updatedAt: review.updatedAt
    }))
  }))
}

export async function getSubmissionsByUser(userId: string): Promise<Submission[]> {
  const submissions = await prisma.submission.findMany({
    where: { userId },
    include: {
      challenge: {
        include: {
          prompt: true
        }
      },
      reviews: {
        include: {
          reviewer: true
        }
      }
    },
    orderBy: { createdAt: 'desc' }
  })

  return submissions.map(submission => ({
    ...submission,
    aiScore: JSON.parse(submission.aiScore),
    challenge: {
      ...submission.challenge,
      scoringRubric: JSON.parse(submission.challenge.scoringRubric),
      prompt: {
        ...submission.challenge.prompt,
        tags: JSON.parse(submission.challenge.prompt.tags)
      }
    },
    reviews: submission.reviews.map(review => ({
      ...review,
      createdAt: review.createdAt,
      updatedAt: review.updatedAt
    }))
  }))
}

export async function getSubmissionById(submissionId: string): Promise<Submission | null> {
  const submission = await prisma.submission.findUnique({
    where: { submissionId },
    include: {
      user: true,
      challenge: {
        include: {
          prompt: true
        }
      },
      reviews: {
        include: {
          reviewer: true
        }
      }
    }
  })

  if (!submission) return null

  return {
    ...submission,
    aiScore: JSON.parse(submission.aiScore),
    challenge: {
      ...submission.challenge,
      scoringRubric: JSON.parse(submission.challenge.scoringRubric),
      prompt: {
        ...submission.challenge.prompt,
        tags: JSON.parse(submission.challenge.prompt.tags)
      }
    },
    reviews: submission.reviews.map(review => ({
      ...review,
      createdAt: review.createdAt,
      updatedAt: review.updatedAt
    }))
  }
}

export async function createSubmission(submissionData: Omit<Submission, 'createdAt' | 'updatedAt'>): Promise<Submission> {
  const submission = await prisma.submission.create({
    data: {
      ...submissionData,
      aiScore: JSON.stringify(submissionData.aiScore)
    },
    include: {
      user: true,
      challenge: {
        include: {
          prompt: true
        }
      }
    }
  })

  return {
    ...submission,
    aiScore: JSON.parse(submission.aiScore),
    challenge: {
      ...submission.challenge,
      scoringRubric: JSON.parse(submission.challenge.scoringRubric),
      prompt: {
        ...submission.challenge.prompt,
        tags: JSON.parse(submission.challenge.prompt.tags)
      }
    }
  }
}

export async function updateSubmissionScore(submissionId: string, aiScore: Submission['aiScore']): Promise<Submission> {
  const submission = await prisma.submission.update({
    where: { submissionId },
    data: {
      aiScore: JSON.stringify(aiScore)
    },
    include: {
      user: true,
      challenge: {
        include: {
          prompt: true
        }
      }
    }
  })

  return {
    ...submission,
    aiScore: JSON.parse(submission.aiScore),
    challenge: {
      ...submission.challenge,
      scoringRubric: JSON.parse(submission.challenge.scoringRubric),
      prompt: {
        ...submission.challenge.prompt,
        tags: JSON.parse(submission.challenge.prompt.tags)
      }
    }
  }
}

