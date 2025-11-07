import { Campaign } from "../types"
import api from "./api"

export const campaignService = {
  getCampaigns: async (): Promise<Campaign[]> => {
    const { data } = await api.get("/campaigns")
    return data.campaigns
  },
  getCampaign: async (id: string): Promise<Campaign> => {
    const { data } = await api.get(`/campaigns/${id}`)
    return data.campaign
  },
  createCampaign: async (campaignData: Partial<Campaign>): Promise<Campaign> => {
    const { data } = await api.post("/campaigns", campaignData)
    return data.campaign
  },
  updateCampaign: async (id: string, campaignData: Partial<Campaign>): Promise<Campaign> => {
    const { data } = await api.put(`/campaigns/${id}`, campaignData)
    return data.campaign
  },
  deleteCampaign: async (id: string): Promise<void> => {
    await api.delete(`/campaigns/${id}`)
  },
}
