import { prisma } from './index'
import { Review } from '@/types'

export async function getReviewsBySubmission(submissionId: string): Promise<Review[]> {
  const reviews = await prisma.review.findMany({
    where: { submissionId },
    include: {
      reviewer: true
    },
    orderBy: { createdAt: 'desc' }
  })

  return reviews.map(review => ({
    ...review,
    createdAt: review.createdAt,
    updatedAt: review.updatedAt
  }))
}

export async function getReviewsByUser(userId: string): Promise<Review[]> {
  const reviews = await prisma.review.findMany({
    where: { reviewerId: userId },
    include: {
      submission: {
        include: {
          user: true,
          challenge: {
            include: {
              prompt: true
            }
          }
        }
      }
    },
    orderBy: { createdAt: 'desc' }
  })

  return reviews.map(review => ({
    ...review,
    submission: {
      ...review.submission,
      aiScore: JSON.parse(review.submission.aiScore),
      challenge: {
        ...review.submission.challenge,
        scoringRubric: JSON.parse(review.submission.challenge.scoringRubric),
        prompt: {
          ...review.submission.challenge.prompt,
          tags: JSON.parse(review.submission.challenge.prompt.tags)
        }
      }
    },
    createdAt: review.createdAt,
    updatedAt: review.updatedAt
  }))
}

export async function createReview(reviewData: Omit<Review, 'createdAt' | 'updatedAt'>): Promise<Review> {
  const review = await prisma.review.create({
    data: reviewData,
    include: {
      reviewer: true
    }
  })

  return {
    ...review,
    createdAt: review.createdAt,
    updatedAt: review.updatedAt
  }
}

export async function getReviewById(reviewId: string): Promise<Review | null> {
  const review = await prisma.review.findUnique({
    where: { reviewId },
    include: {
      reviewer: true,
      submission: {
        include: {
          user: true,
          challenge: {
            include: {
              prompt: true
            }
          }
        }
      }
    }
  })

  if (!review) return null

  return {
    ...review,
    submission: {
      ...review.submission,
      aiScore: JSON.parse(review.submission.aiScore),
      challenge: {
        ...review.submission.challenge,
        scoringRubric: JSON.parse(review.submission.challenge.scoringRubric),
        prompt: {
          ...review.submission.challenge.prompt,
          tags: JSON.parse(review.submission.challenge.prompt.tags)
        }
      }
    },
    createdAt: review.createdAt,
    updatedAt: review.updatedAt
  }
}

