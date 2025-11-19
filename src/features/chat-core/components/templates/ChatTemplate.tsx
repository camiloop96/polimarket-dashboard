import { useState } from "react"
import { Card } from "@/components/ui/card"
import { ChatMessages } from "../organisms/ChatMessages"
import { ChatInput } from "../molecules/ChatInput"
import { ChatSidebar } from "../organisms/ChatSidebar"
import { Message, Chat } from "../../types"

interface ChatTemplateProps {
  chats: Chat[]
  activeChatId?: string
  messages: Message[]
  isLoading: boolean
  isBotEnabled: boolean
  onChatSelect: (chatId: string) => void
  onNewChat: () => void
  onSendMessage: (content: string) => void
  onToggleBot: () => void
}

export function ChatTemplate({
  chats,
  activeChatId,
  messages,
  isLoading,
  isBotEnabled,
  onChatSelect,
  onNewChat,
  onSendMessage,
  onToggleBot,
}: ChatTemplateProps) {
  return (
    <div className="h-[calc(100vh-4rem)] flex bg-background">
      <div className="w-80 flex-shrink-0 border-r border-border bg-card">
        <ChatSidebar
          chats={chats}
          activeChatId={activeChatId}
          onChatSelect={onChatSelect}
          onNewChat={onNewChat}
        />
      </div>
      <div className="flex-1 flex flex-col p-4">
        <Card className="flex-1 flex flex-col overflow-hidden">
          <div className="border-b p-4 bg-card">
            <h1 className="text-2xl font-bold">
              {chats.find((c) => c.id === activeChatId)?.title || "Chat"}
            </h1>
          </div>
          <ChatMessages messages={messages} />
          <ChatInput
            onSendMessage={onSendMessage}
            isLoading={isLoading}
            isBotEnabled={isBotEnabled}
            onToggleBot={onToggleBot}
          />
        </Card>
      </div>
    </div>
  )
}

