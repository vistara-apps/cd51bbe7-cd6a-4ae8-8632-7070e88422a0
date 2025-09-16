import { prisma } from './index'
import { Prompt } from '@/types'

export async function getPrompts(filters?: {
  category?: string
  difficulty?: string
  tags?: string[]
}): Promise<Prompt[]> {
  const where: any = {}

  if (filters?.category) {
    where.category = filters.category
  }

  if (filters?.difficulty) {
    where.difficulty = filters.difficulty
  }

  if (filters?.tags && filters.tags.length > 0) {
    where.tags = {
      hasSome: filters.tags
    }
  }

  const prompts = await prisma.prompt.findMany({
    where,
    orderBy: { createdAt: 'desc' }
  })

  return prompts.map(prompt => ({
    ...prompt,
    tags: JSON.parse(prompt.tags)
  }))
}

export async function getPromptById(promptId: string): Promise<Prompt | null> {
  const prompt = await prisma.prompt.findUnique({
    where: { promptId }
  })

  if (!prompt) return null

  return {
    ...prompt,
    tags: JSON.parse(prompt.tags)
  }
}

export async function createPrompt(promptData: Omit<Prompt, 'createdAt' | 'updatedAt'>): Promise<Prompt> {
  const prompt = await prisma.prompt.create({
    data: {
      ...promptData,
      tags: JSON.stringify(promptData.tags)
    }
  })

  return {
    ...prompt,
    tags: JSON.parse(prompt.tags)
  }
}

export async function getPromptCategories(): Promise<string[]> {
  const categories = await prisma.prompt.findMany({
    select: { category: true },
    distinct: ['category']
  })

  return categories.map(c => c.category)
}

