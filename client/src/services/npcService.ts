import { NPC, CreateNPCInput, UpdateNPCInput } from "../types"
import api from "./api"

export const npcService = {
  getNpcs: async (campaignId: string): Promise<NPC[]> => {
    const { data } = await api.get<{ success: boolean; npcs: NPC[] }>(
      `/campaigns/${campaignId}/npcs`
    )
    return data.npcs
  },
  getNpc: async (npcId: string): Promise<NPC> => {
    const { data } = await api.get<{ success: boolean; npc: NPC }>(`/npcs/${npcId}`)
    return data.npc
  },
  createNpc: async (campaignId: string, npc: CreateNPCInput): Promise<NPC> => {
    const { data } = await api.post<{ success: boolean; npc: NPC }>(
      `/campaigns/${campaignId}/npcs`,
      npc
    )
    return data.npc
  },
  updateNpc: async (npcId: string, npcData: UpdateNPCInput): Promise<NPC> => {
    const { data } = await api.put<{ success: boolean; npc: NPC }>(`/npcs/${npcId}`, npcData)
    return data.npc
  },
  deleteNpc: async (npcId: string): Promise<void> => {
    await api.delete(`/npcs/${npcId}`)
  }
}
