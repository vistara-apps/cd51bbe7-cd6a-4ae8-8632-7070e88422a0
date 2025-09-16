export interface User {
  userId: string;
  farcasterId: string;
  username: string;
  profilePicUrl?: string;
  achievements: string[];
  leaderboardStats: {
    totalScore: number;
    challengesCompleted: number;
    rank: number;
  };
  createdAt: Date;
  updatedAt: Date;
}

export interface Prompt {
  promptId: string;
  text: string;
  createdBy: string;
  tags: string[];
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
  createdAt: Date;
  updatedAt: Date;
}

export interface Challenge {
  challengeId: string;
  promptId: string;
  startTime: Date;
  endTime: Date;
  type: 'timed' | 'untimed';
  scoringRubric: {
    creativity: number;
    relevance: number;
    adherence: number;
  };
  prize?: string;
  status: 'active' | 'completed' | 'upcoming';
  createdAt: Date;
  updatedAt: Date;
}

export interface Submission {
  submissionId: string;
  challengeId: string;
  userId: string;
  content: string;
  aiScore: {
    total: number;
    creativity: number;
    relevance: number;
    adherence: number;
    feedback: string;
  };
  peerScore?: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Review {
  reviewId: string;
  submissionId: string;
  reviewerId: string;
  comment: string;
  rating: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface LeaderboardEntry {
  userId: string;
  username: string;
  profilePicUrl?: string;
  totalScore: number;
  challengesCompleted: number;
  rank: number;
}

export interface ChallengeCard {
  challengeId: string;
  prompt: Prompt;
  startTime: Date;
  endTime: Date;
  type: 'timed' | 'untimed';
  status: 'active' | 'completed' | 'upcoming';
  participantCount: number;
  prize?: string;
}

export interface LLMResponse {
  score: number;
  feedback: string;
  breakdown: {
    creativity: number;
    relevance: number;
    adherence: number;
  };
}

