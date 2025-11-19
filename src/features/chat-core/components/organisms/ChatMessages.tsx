import { Message } from "../../types"
import { ChatMessage } from "../atoms/ChatMessage"

interface ChatMessagesProps {
  messages: Message[]
}

export function ChatMessages({ messages }: ChatMessagesProps) {
  return (
    <div className="flex-1 overflow-y-auto p-4">
      {messages.length === 0 ? (
        <div className="flex items-center justify-center h-full text-muted-foreground">
          <p>No hay mensajes aún. ¡Comienza una conversación!</p>
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {messages.map((message) => (
            <ChatMessage key={message.id} message={message} />
          ))}
        </div>
      )}
    </div>
  )
}

