import { prisma } from './index'
import { User } from '@/types'

export async function getUserByFarcasterId(farcasterId: string): Promise<User | null> {
  const user = await prisma.user.findUnique({
    where: { farcasterId }
  })

  if (!user) return null

  return {
    ...user,
    leaderboardStats: JSON.parse(user.leaderboardStats),
    achievements: JSON.parse(user.achievements)
  }
}

export async function createUser(userData: Omit<User, 'createdAt' | 'updatedAt'>): Promise<User> {
  const user = await prisma.user.create({
    data: {
      ...userData,
      leaderboardStats: JSON.stringify(userData.leaderboardStats),
      achievements: JSON.stringify(userData.achievements)
    }
  })

  return {
    ...user,
    leaderboardStats: JSON.parse(user.leaderboardStats),
    achievements: JSON.parse(user.achievements)
  }
}

export async function updateUser(userId: string, updates: Partial<User>): Promise<User> {
  const updateData: any = { ...updates }

  if (updates.leaderboardStats) {
    updateData.leaderboardStats = JSON.stringify(updates.leaderboardStats)
  }

  if (updates.achievements) {
    updateData.achievements = JSON.stringify(updates.achievements)
  }

  const user = await prisma.user.update({
    where: { userId },
    data: updateData
  })

  return {
    ...user,
    leaderboardStats: JSON.parse(user.leaderboardStats),
    achievements: JSON.parse(user.achievements)
  }
}

export async function getLeaderboard(limit: number = 50): Promise<User[]> {
  const users = await prisma.user.findMany({
    orderBy: {
      leaderboardStats: 'desc' // This won't work perfectly with JSON, but we'll handle sorting in memory
    },
    take: limit
  })

  return users.map(user => ({
    ...user,
    leaderboardStats: JSON.parse(user.leaderboardStats),
    achievements: JSON.parse(user.achievements)
  })).sort((a, b) => b.leaderboardStats.totalScore - a.leaderboardStats.totalScore)
}

