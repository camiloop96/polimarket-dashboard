import { useState } from "react"
import { Helmet } from "@/components/Helmet"
import { ChatTemplate } from "../components/templates/ChatTemplate"
import { Message, Chat } from "../types"

export function ChatPage() {
  const [chats, setChats] = useState<Chat[]>([
    {
      id: "1",
      title: "Chat de ejemplo",
      lastMessage: "Hola, ¿cómo estás?",
      lastMessageTime: new Date(Date.now() - 3600000),
      unreadCount: 2,
    },
    {
      id: "2",
      title: "Conversación sobre React",
      lastMessage: "Entiendo, gracias por la explicación",
      lastMessageTime: new Date(Date.now() - 7200000),
    },
    {
      id: "3",
      title: "Soporte técnico",
      lastMessage: "El problema está resuelto",
      lastMessageTime: new Date(Date.now() - 86400000),
    },
  ])
  const [activeChatId, setActiveChatId] = useState<string | undefined>(
    chats[0]?.id
  )
  const [messages, setMessages] = useState<Message[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [isBotEnabled, setIsBotEnabled] = useState(true)

  const handleSendMessage = async (content: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      content,
      role: "user",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setIsLoading(true)

    // Actualizar el chat activo con el último mensaje
    if (activeChatId) {
      setChats((prev) =>
        prev.map((chat) =>
          chat.id === activeChatId
            ? {
                ...chat,
                lastMessage: content,
                lastMessageTime: new Date(),
              }
            : chat
        )
      )
    }

    // Simular respuesta del asistente solo si el bot está activado
    if (isBotEnabled) {
      setTimeout(() => {
        const assistantMessage: Message = {
          id: (Date.now() + 1).toString(),
          content: `Recibí tu mensaje: "${content}". Esta es una respuesta de ejemplo.`,
          role: "assistant",
          timestamp: new Date(),
        }
        setMessages((prev) => [...prev, assistantMessage])
        setIsLoading(false)

        // Actualizar el chat con la respuesta
        if (activeChatId) {
          setChats((prev) =>
            prev.map((chat) =>
              chat.id === activeChatId
                ? {
                    ...chat,
                    lastMessage: assistantMessage.content,
                    lastMessageTime: new Date(),
                  }
                : chat
            )
          )
        }
      }, 1000)
    } else {
      setIsLoading(false)
    }
  }

  const handleChatSelect = (chatId: string) => {
    setActiveChatId(chatId)
    // Limpiar mensajes al cambiar de chat (aquí cargarías los mensajes del chat seleccionado)
    setMessages([])

    // Marcar como leído
    setChats((prev) =>
      prev.map((chat) =>
        chat.id === chatId ? { ...chat, unreadCount: 0 } : chat
      )
    )
  }

  const handleNewChat = () => {
    const newChat: Chat = {
      id: Date.now().toString(),
      title: `Nuevo Chat ${chats.length + 1}`,
    }
    setChats((prev) => [newChat, ...prev])
    setActiveChatId(newChat.id)
    setMessages([])
  }

  return (
    <>
      <Helmet
        title="Chat | Dashboard"
        description="Gestiona tus conversaciones y chats"
      />
      <ChatTemplate
        chats={chats}
        activeChatId={activeChatId}
        messages={messages}
        isLoading={isLoading}
        isBotEnabled={isBotEnabled}
        onChatSelect={handleChatSelect}
        onNewChat={handleNewChat}
        onSendMessage={handleSendMessage}
        onToggleBot={() => setIsBotEnabled(!isBotEnabled)}
      />
    </>
  )
}
