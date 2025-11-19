export interface Message {
  id: string
  content: string
  role: "user" | "assistant"
  timestamp: Date
}

export interface Chat {
  id: string
  title: string
  lastMessage?: string
  lastMessageTime?: Date
  unreadCount?: number
}

export interface ChatState {
  messages: Message[]
  isLoading: boolean
  error: string | null
}

