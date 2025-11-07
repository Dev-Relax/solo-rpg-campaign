export interface User {
  id: string
  email: string
  name: string
  createdAt?: string
}

export interface AuthResponse {
  success: boolean
  message: string
  accessToken: string
  user: User
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterCredentials {
  email: string
  name: string
  password: string
}

export interface Campaign {
  _id: string
  userId: string
  title: string
  system: string
  description?: string
  sessionCount?: number
  npcCount?: number
  createdAt: string
  updatedAt: string
}

export interface Session {
  _id: string
  campaignId: string
  sessionNumber: number
  date: string
  summary: string
  content: string
  oracleRolls: string[]
  tags?: string[]
  createdAt: string
  updatedAt: string
}

export type CreateSessionInput = Omit<Session, '_id' | 'createdAt' | 'updatedAt'>
export type UpdateSessionInput = Partial<CreateSessionInput>

export interface NPC {
  _id: string
  campaignId: string
  name: string
  role: string
  description: string
  notes?: string
  firstMet?: string
  relationship?: "hostile" | "unfriendly" | "neutral" | "friendly" | "ally"
  isAlive: boolean
  createdAt: string
  updatedAt: string
}

export interface NPCInput {
  name: string
  role: string
  description: string
  notes?: string
  firstMet?: string
  relationship?: "hostile" | "unfriendly" | "neutral" | "friendly" | "ally"
  isAlive?: boolean
}

export type CreateNPCInput = NPCInput
export type UpdateNPCInput = Partial<NPCInput>

export interface OracleTable {
  id: string
  name: string
  category: string
  options: string[]
}

export interface OracleResult {
  tableName: string
  result: string
  timestamp: Date
}
