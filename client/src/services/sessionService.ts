import { Session, CreateSessionInput, UpdateSessionInput } from "../types"
import api from "./api"

export const sessionService = {
  getSessions: async (campaignId: string): Promise<Session[]> => {
    const { data } = await api.get<{ success: boolean; sessions: Session[] }>(
      `/campaigns/${campaignId}/sessions`
    )
    
    return data.sessions
  },
  getSession: async (sessionId: string): Promise<Session> => {
    const { data } = await api.get<{ success: boolean; session: Session }>(`/sessions/${sessionId}`)
    return data.session
  },
  createSession: async (
    campaignId: string,
    session: Partial<CreateSessionInput>
  ): Promise<Session> => {
    const { data } = await api.post<{ success: boolean; session: Session }>(
      `/campaigns/${campaignId}/sessions`,
      session
    )
    return data.session
  },
  updateSession: async (sessionId: string, session: UpdateSessionInput): Promise<Session> => {
    const { data } = await api.put<{ success: boolean; session: Session }>(
      `/sessions/${sessionId}`,
      session
    )
    return data.session
  },
  deleteSession: async (sessionId: string): Promise<void> => {
    await api.delete(`/sessions/${sessionId}`)
  },
}
