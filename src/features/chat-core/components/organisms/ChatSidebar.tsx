import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { ChatListItem } from "../molecules/ChatListItem"
import { Chat } from "../../types"
import { Plus } from "lucide-react"

interface ChatSidebarProps {
  chats: Chat[]
  activeChatId?: string
  onChatSelect?: (chatId: string) => void
  onNewChat?: () => void
}

export function ChatSidebar({
  chats,
  activeChatId,
  onChatSelect,
  onNewChat,
}: ChatSidebarProps) {
  return (
    <div className="flex flex-col h-full bg-card">
      <div className="p-4 border-b">
        <Button onClick={onNewChat} className="w-full" size="sm">
          <Plus className="h-4 w-4 mr-2" />
          Nuevo Chat
        </Button>
      </div>
      <div className="flex-1 overflow-y-auto">
        <div className="flex flex-col">
          {chats.length === 0 ? (
            <div className="p-4 text-center text-sm text-muted-foreground">
              No hay chats. Crea uno nuevo para comenzar.
            </div>
          ) : (
            chats.map((chat) => (
              <ChatListItem
                key={chat.id}
                chat={chat}
                isActive={chat.id === activeChatId}
                onClick={() => onChatSelect?.(chat.id)}
              />
            ))
          )}
        </div>
      </div>
    </div>
  )
}

