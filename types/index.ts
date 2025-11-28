export interface User {
  id: string
  name: string
  vote: string | null
  hasVoted: boolean
}

export interface Room {
  id: string
  users: User[]
  isRevealed: boolean
  currentStory: string
  createdAt: number
}

export const FIBONACCI_SEQUENCE = ['1', '2', '3', '5', '8', '13', '21', '34', '55', '89']
export const SPECIAL_CARDS = ['☕', '?']

