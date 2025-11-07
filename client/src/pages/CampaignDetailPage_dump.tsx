import React, { useState, useEffect, useCallback } from "react"
import { useParams, useNavigate } from "react-router"
import { campaignService } from "../services/campaignService.ts"
import { sessionService } from "../services/sessionService.ts"
import { npcService } from "../services/npcService.ts"
import { Campaign, Session, NPC, CreateSessionInput, CreateNPCInput } from "../types/index.ts"
import NavBar from "../components/NavBar.tsx"
import SessionListItem from "../components/SessionListItem.tsx"
import SessionDetail from "../components/SessionDetail.tsx"
import SessionModal from "../components/SessionModal.tsx"
import NPCCard from "../components/NPCCard.tsx"
import NPCModal from "../components/NPCModal.tsx"
import OraclePanel from "../components/OraclePanel.tsx"
import ConfirmModal from "../components/ConfirmModal.tsx"
import EmptyState from "../components/EmptyState.tsx"
import {
  ArrowLeft,
  Plus,
  BookOpen,
  Users,
  Settings,
  Download,
  Loader2,
  Sparkles,
  Scroll,
  Map,
} from "lucide-react"
import toast from "react-hot-toast"

const CampaignDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  console.log(id)
  // Data states
  const [campaign, setCampaign] = useState<Campaign | null>(null)
  const [sessions, setSessions] = useState<Session[]>([])
  const [npcs, setNPCs] = useState<NPC[]>([])
  const [selectedSession, setSelectedSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(true)

  // Modal states
  const [showSessionModal, setShowSessionModal] = useState(false)
  const [showNPCModal, setShowNPCModal] = useState(false)
  const [showDeleteSessionModal, setShowDeleteSessionModal] = useState(false)
  const [showDeleteNPCModal, setShowDeleteNPCModal] = useState(false)
  const [sessionModalMode, setSessionModalMode] = useState<"create" | "edit">("create")
  const [npcModalMode, setNPCModalMode] = useState<"create" | "edit">("create")
  const [editingSession, setEditingSession] = useState<Session | null>(null)
  const [editingNPC, setEditingNPC] = useState<NPC | null>(null)
  const [deleteLoading, setDeleteLoading] = useState(false)

  // Oracle rolls for current session
  const [currentOracleRolls, setCurrentOracleRolls] = useState<string[]>([])

  const loadCampaignData = useCallback(async () => {
    if (!id) return

    try {
      setLoading(true)
      const [campaignData, sessionsData, npcsData] = await Promise.all([
        campaignService.getCampaign(id),
        sessionService.getSessions(id),
        npcService.getNpcs(id),
      ])

      setCampaign(campaignData)
      setSessions(sessionsData)
      setNPCs(npcsData)

      if (sessionsData.length > 0 && !selectedSession) {
        setSelectedSession(sessionsData[0])
      }
    } catch (err) {
      if (err instanceof Error) {
        console.error("Failed to load campaign:", err)
        toast.error("Failed to load campaign data")
        navigate("/campaigns")
      }
    } finally {
      setLoading(false)
    }
  }, [id, navigate, selectedSession])

  // Load campaign data
  useEffect(() => {
    if (id) {
      loadCampaignData()
    }
  }, [id, loadCampaignData])

  // Session handlers
  const handleCreateSession = () => {
    setSessionModalMode("create")
    setEditingSession(null)
    setShowSessionModal(true)
  }

  const handleEditSession = () => {
    if (!selectedSession) return
    setSessionModalMode("edit")
    setEditingSession(selectedSession)
    setShowSessionModal(true)
  }

  const handleDeleteSession = () => {
    if (!selectedSession) return
    setShowDeleteSessionModal(true)
  }

  const handleSaveSession = async (data: Partial<CreateSessionInput>) => {
    if (!id) return

    if (sessionModalMode === "create") {
      const newSession = await sessionService.createSession(id, data)
      setSessions([newSession, ...sessions])
      setSelectedSession(newSession)
      setCurrentOracleRolls([])
      toast.success("Session created successfully!")
    } else if (editingSession) {
      const updatedSession = await sessionService.updateSession(editingSession._id, data)
      setSessions(sessions.map((s) => (s._id === updatedSession._id ? updatedSession : s)))
      setSelectedSession(updatedSession)
      toast.success("Session updated successfully!")
    }
  }

  const handleConfirmDeleteSession = async () => {
    if (!selectedSession) return

    try {
      setDeleteLoading(true)
      await sessionService.deleteSession(selectedSession._id)
      const newSessions = sessions.filter((s) => s._id !== selectedSession._id)
      setSessions(newSessions)
      setSelectedSession(newSessions.length > 0 ? newSessions[0] : null)
      setShowDeleteSessionModal(false)
      toast.success("Session deleted successfully!")
    } catch (err) {
      if (err instanceof Error) {
        toast.error("Failed to delete session")
      }
    } finally {
      setDeleteLoading(false)
    }
  }

  // NPC handlers
  const handleCreateNPC = () => {
    setNPCModalMode("create")
    setEditingNPC(null)
    setShowNPCModal(true)
  }

  const handleEditNPC = (npc: NPC) => {
    setNPCModalMode("edit")
    setEditingNPC(npc)
    setShowNPCModal(true)
  }

  const handleDeleteNPC = (npc: NPC) => {
    setEditingNPC(npc)
    setShowDeleteNPCModal(true)
  }

  const handleSaveNPC = async (data: CreateNPCInput) => {
    if (!id) return

    if (npcModalMode === "create") {
      const newNPC = await npcService.createNpc(id, data)
      setNPCs([...npcs, newNPC])
      toast.success("NPC created successfully!")
    } else if (editingNPC) {
      const updatedNPC = await npcService.updateNpc(editingNPC._id, data)
      setNPCs(npcs.map((n) => (n._id === updatedNPC._id ? updatedNPC : n)))
      toast.success("NPC updated successfully!")
    }
  }

  const handleConfirmDeleteNPC = async () => {
    if (!editingNPC) return

    try {
      setDeleteLoading(true)
      await npcService.deleteNpc(editingNPC._id)
      setNPCs(npcs.filter((n) => n._id !== editingNPC._id))
      setShowDeleteNPCModal(false)
      setEditingNPC(null)
      toast.success("NPC deleted successfully!")
    } catch (err) {
      if (err instanceof Error) {
        toast.error("Failed to delete NPC")
      }
    } finally {
      setDeleteLoading(false)
    }
  }

  // Oracle handler
  const handleOracleRoll = (result: string) => {
    setCurrentOracleRolls([...currentOracleRolls, result])
  }

  // Export campaign
  const handleExport = () => {
    if (!campaign) return

    const data = {
      campaign,
      sessions,
      npcs,
    }

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${campaign.title.replace(/\s/g, "_")}_export.json`
    a.click()
    toast.success("Campaign exported successfully!")
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-base-200">
        <NavBar />
        <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
          <div className="text-center">
            <Loader2 className="w-16 h-16 animate-spin text-primary mx-auto mb-4" />
            <p className="text-base-content/70">Loading campaign...</p>
          </div>
        </div>
      </div>
    )
  }

  if (!campaign) {
    return (
      <div className="min-h-screen bg-base-200">
        <NavBar />
        <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
          <div className="text-center">
            <BookOpen className="w-24 h-24 text-base-content/30 mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2">Campaign not found</h2>
            <button onClick={() => navigate("/campaigns")} className="btn btn-primary">
              Back to Campaigns
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-base-200">
      <NavBar />

      {/* Hero Header */}
      <div className="bg-linear-to-br from-primary/20 via-secondary/20 to-accent/20 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden opacity-10">
          <div className="absolute top-10 left-10 w-64 h-64 bg-primary rounded-full blur-3xl animate-float"></div>
          <div
            className="absolute bottom-10 right-10 w-80 h-80 bg-secondary rounded-full blur-3xl animate-float"
            style={{ animationDelay: "2s" }}
          ></div>
        </div>

        <div className="container mx-auto px-4 py-8 relative z-10">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <button onClick={() => navigate("/campaigns")} className="btn btn-circle btn-ghost">
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div>
                <h1 className="text-3xl md:text-4xl font-bold bg-linear-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                  {campaign.title}
                </h1>
                <div className="flex flex-wrap items-center gap-3 mt-2">
                  <div className="badge badge-primary gap-2">
                    <BookOpen className="w-3 h-3" />
                    {campaign.system}
                  </div>
                  <div className="badge badge-ghost gap-2">
                    <Scroll className="w-3 h-3" />
                    {sessions.length} Sessions
                  </div>
                  <div className="badge badge-ghost gap-2">
                    <Users className="w-3 h-3" />
                    {npcs.length} NPCs
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <button onClick={handleExport} className="btn btn-ghost gap-2">
                <Download className="w-4 h-4" />
                Export
              </button>
              <button className="btn btn-ghost btn-circle">
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-6 max-w-[1920px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Sidebar - Sessions */}
          <div className="lg:col-span-3">
            <div className="card bg-base-100 shadow-xl sticky top-20">
              <div className="card-body">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="card-title">
                    <Scroll className="w-5 h-5 text-primary" />
                    Sessions
                  </h2>
                  <button
                    onClick={handleCreateSession}
                    className="btn btn-primary btn-sm btn-circle"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-2 max-h-[calc(100vh-300px)] overflow-y-auto">
                  {sessions.length === 0 ? (
                    <EmptyState
                      icon={Scroll}
                      title="No Sessions"
                      description="Start your adventure!"
                      action={{
                        label: "Create Session",
                        onClick: handleCreateSession,
                      }}
                    />
                  ) : (
                    sessions.map((session) => (
                      <SessionListItem
                        key={session._id}
                        session={session}
                        isSelected={selectedSession?._id === session._id}
                        onClick={() => setSelectedSession(session)}
                      />
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Center - Session Detail */}
          <div className="lg:col-span-6">
            {selectedSession ? (
              <SessionDetail
                session={selectedSession}
                onEdit={handleEditSession}
                onDelete={handleDeleteSession}
              />
            ) : (
              <div className="card bg-base-100 shadow-xl">
                <div className="card-body">
                  <EmptyState
                    icon={BookOpen}
                    title="No Session Selected"
                    description="Select a session from the list or create a new one"
                    action={{
                      label: "Create First Session",
                      onClick: handleCreateSession,
                    }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Right Sidebar - Tools */}
          <div className="lg:col-span-3 space-y-6">
            {/* Oracle Panel */}
            <OraclePanel onRollComplete={handleOracleRoll} />

            {/* NPC Tracker */}
            <div className="card bg-base-100 shadow-xl border-2 border-secondary/20">
              <div className="card-body">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="card-title">
                    <Users className="w-5 h-5 text-secondary" />
                    NPCs
                  </h3>
                  <button onClick={handleCreateNPC} className="btn btn-secondary btn-sm btn-circle">
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {npcs.length === 0 ? (
                    <div className="text-center py-8">
                      <Users className="w-12 h-12 text-base-content/30 mx-auto mb-3" />
                      <p className="text-base-content/70 text-sm mb-3">No NPCs yet</p>
                      <button onClick={handleCreateNPC} className="btn btn-secondary btn-sm">
                        Add First NPC
                      </button>
                    </div>
                  ) : (
                    npcs.map((npc) => (
                      <NPCCard
                        key={npc._id}
                        npc={npc}
                        onEdit={() => handleEditNPC(npc)}
                        onDelete={() => handleDeleteNPC(npc)}
                      />
                    ))
                  )}
                </div>
              </div>
            </div>

            {/* Quick Reference */}
            <div className="card bg-base-100 shadow-xl">
              <div className="card-body">
                <h3 className="card-title">
                  <Map className="w-5 h-5 text-accent" />
                  Quick Tips
                </h3>
                <div className="space-y-2 text-sm text-base-content/70">
                  <div className="flex items-start gap-2">
                    <Sparkles className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                    <span>Use oracles to guide your story</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Users className="w-4 h-4 text-secondary mt-0.5 shrink-0" />
                    <span>Track NPCs as you meet them</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Scroll className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                    <span>Write sessions in present tense</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      <SessionModal
        isOpen={showSessionModal}
        onClose={() => {
          setShowSessionModal(false)
          setCurrentOracleRolls([])
        }}
        onSave={handleSaveSession}
        session={editingSession}
        mode={sessionModalMode}
        currentOracleRolls={currentOracleRolls}
      />

      <NPCModal
        isOpen={showNPCModal}
        onClose={() => setShowNPCModal(false)}
        onSave={handleSaveNPC}
        npc={editingNPC}
        mode={npcModalMode}
      />

      <ConfirmModal
        isOpen={showDeleteSessionModal}
        onClose={() => setShowDeleteSessionModal(false)}
        onConfirm={handleConfirmDeleteSession}
        title="Delete Session"
        message={`Are you sure you want to delete Session ${selectedSession?.sessionNumber}? This action cannot be undone.`}
        confirmText="Delete Session"
        confirmColor="error"
        loading={deleteLoading}
      />

      <ConfirmModal
        isOpen={showDeleteNPCModal}
        onClose={() => setShowDeleteNPCModal(false)}
        onConfirm={handleConfirmDeleteNPC}
        title="Delete NPC"
        message={`Are you sure you want to delete "${editingNPC?.name}"? This action cannot be undone.`}
        confirmText="Delete NPC"
        confirmColor="error"
        loading={deleteLoading}
      />
    </div>
  )
}

export default CampaignDetailPage
