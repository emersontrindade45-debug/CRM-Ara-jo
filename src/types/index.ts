export type Channel = 'whatsapp' | 'instagram' | 'landing_page'

export type Role = 'admin' | 'funcionario'

export type LeadStatus = 'active' | 'lost' | 'won'

export type InteractionType = 'note' | 'whatsapp' | 'instagram' | 'stage_change' | 'follow_up'

export type FollowUpStatus = 'pending' | 'done' | 'cancelled'

export interface User {
  id: string
  email: string
  name: string
  role: Role
  avatarUrl?: string
  createdAt: Date
}

export interface PipelineStage {
  id: string
  name: string
  order: number
  color?: string
  createdAt: Date
}

export interface Tag {
  id: string
  name: string
  color: string
  createdAt: Date
}

export interface Lead {
  id: string
  name: string
  phone?: string
  email?: string
  channel: Channel
  stageId: string
  stage?: PipelineStage
  assigneeId?: string
  assignee?: User
  value?: number
  tags?: Tag[]
  status: LeadStatus
  createdAt: Date
  updatedAt: Date
}

export interface Interaction {
  id: string
  leadId: string
  userId?: string
  user?: User
  type: InteractionType
  content: string
  metadata?: Record<string, unknown>
  createdAt: Date
}

export interface FollowUp {
  id: string
  leadId: string
  lead?: Lead
  assignedToId?: string
  assignee?: User
  scheduledAt: Date
  message?: string
  status: FollowUpStatus
  createdAt: Date
}

export interface Attachment {
  id: string
  leadId: string
  fileName: string
  storagePath: string
  uploadedById: string
  uploadedBy?: User
  createdAt: Date
}
