import { Chat } from "../../types"
import { cn } from "@/lib/utils"

interface ChatListItemProps {
  chat: Chat
  isActive?: boolean
  onClick?: () => void
}

export function ChatListItem({ chat, isActive, onClick }: ChatListItemProps) {
  const formatTime = (date?: Date) => {
    if (!date) return ""
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const minutes = Math.floor(diff / 60000)
    const hours = Math.floor(diff / 3600000)
    const days = Math.floor(diff / 86400000)

    if (minutes < 1) return "Ahora"
    if (minutes < 60) return `${minutes}m`
    if (hours < 24) return `${hours}h`
    if (days < 7) return `${days}d`
    return date.toLocaleDateString("es-ES", { day: "numeric", month: "short" })
  }

  return (
    <div
      onClick={onClick}
      className={cn(
        "flex flex-col gap-1 p-3 cursor-pointer hover:bg-accent transition-colors border-b border-border",
        isActive && "bg-accent"
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-semibold text-sm truncate flex-1">
          {chat.title}
        </h3>
        {chat.lastMessageTime && (
          <span className="text-xs text-muted-foreground whitespace-nowrap">
            {formatTime(chat.lastMessageTime)}
          </span>
        )}
      </div>
      {chat.lastMessage && (
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs text-muted-foreground truncate flex-1">
            {chat.lastMessage}
          </p>
          {chat.unreadCount && chat.unreadCount > 0 && (
            <span className="bg-primary text-primary-foreground text-xs font-semibold rounded-full min-w-[20px] h-5 flex items-center justify-center px-1.5">
              {chat.unreadCount > 99 ? "99+" : chat.unreadCount}
            </span>
          )}
        </div>
      )}
    </div>
  )
}

