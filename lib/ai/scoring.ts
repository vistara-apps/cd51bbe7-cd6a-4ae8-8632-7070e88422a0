import OpenAI from 'openai'
import { LLMResponse } from '@/types'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
})

export async function scoreSubmission(
  prompt: string,
  submission: string,
  rubric: {
    creativity: number;
    relevance: number;
    adherence: number;
  }
): Promise<LLMResponse> {
  const systemPrompt = `You are an expert AI prompt engineering evaluator. Your task is to score a creative writing submission based on a given prompt and scoring rubric.

The scoring rubric has three components:
- Creativity: ${rubric.creativity}/100 points
- Relevance: ${rubric.relevance}/100 points  
- Adherence: ${rubric.adherence}/100 points

Please evaluate the submission and provide:
1. A total score out of 100
2. Individual scores for creativity, relevance, and adherence
3. Detailed feedback explaining the scores

Be constructive, specific, and helpful in your feedback.`

  const userPrompt = `Prompt: "${prompt}"

Submission: "${submission}"

Please evaluate this submission according to the rubric and provide scores and feedback.`

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt }
      ],
      temperature: 0.3,
      max_tokens: 1000
    })

    const response = completion.choices[0]?.message?.content

    if (!response) {
      throw new Error('No response from OpenAI')
    }

    // Parse the response to extract scores and feedback
    return parseScoringResponse(response)
  } catch (error) {
    console.error('Error scoring submission:', error)
    // Return a default score if AI evaluation fails
    return {
      score: 50,
      feedback: "Unable to evaluate submission at this time. Please try again later.",
      breakdown: {
        creativity: 50,
        relevance: 50,
        adherence: 50
      }
    }
  }
}

function parseScoringResponse(response: string): LLMResponse {
  // Extract scores using regex patterns
  const totalScoreMatch = response.match(/total score:?\s*(\d+)/i) || response.match(/score:?\s*(\d+)/i)
  const creativityMatch = response.match(/creativity:?\s*(\d+)/i)
  const relevanceMatch = response.match(/relevance:?\s*(\d+)/i)
  const adherenceMatch = response.match(/adherence:?\s*(\d+)/i)

  const totalScore = totalScoreMatch ? parseInt(totalScoreMatch[1]) : 50
  const creativity = creativityMatch ? parseInt(creativityMatch[1]) : 50
  const relevance = relevanceMatch ? parseInt(relevanceMatch[1]) : 50
  const adherence = adherenceMatch ? parseInt(adherenceMatch[1]) : 50

  // Extract feedback (everything after the scores)
  const feedback = response.replace(/\d+\/?\d*/g, '').trim()

  return {
    score: Math.min(100, Math.max(0, totalScore)),
    feedback: feedback || "Evaluation completed.",
    breakdown: {
      creativity: Math.min(100, Math.max(0, creativity)),
      relevance: Math.min(100, Math.max(0, relevance)),
      adherence: Math.min(100, Math.max(0, adherence))
    }
  }
}

export async function generatePromptSuggestions(userHistory: string[]): Promise<string[]> {
  const systemPrompt = `You are an expert AI prompt engineering coach. Based on a user's submission history, suggest 3-5 personalized prompt challenges that would help them improve their skills.`

  const userPrompt = `User's recent submissions:
${userHistory.slice(-5).join('\n\n')}

Please suggest 3-5 prompt challenges that would help this user improve their prompt engineering skills.`

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt }
      ],
      temperature: 0.7,
      max_tokens: 500
    })

    const response = completion.choices[0]?.message?.content

    if (!response) {
      return []
    }

    // Parse suggestions from the response
    return response.split('\n').filter(line => line.trim().length > 0).slice(0, 5)
  } catch (error) {
    console.error('Error generating prompt suggestions:', error)
    return []
  }
}

