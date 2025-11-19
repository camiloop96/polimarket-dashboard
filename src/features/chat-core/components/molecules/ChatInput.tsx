import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { Send, Bot, BotOff } from "lucide-react"
import { cn } from "@/lib/utils"

interface ChatInputProps {
  onSendMessage: (message: string) => void
  isLoading?: boolean
  isBotEnabled?: boolean
  onToggleBot?: () => void
}

export function ChatInput({
  onSendMessage,
  isLoading,
  isBotEnabled = true,
  onToggleBot,
}: ChatInputProps) {
  const [message, setMessage] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (message.trim() && !isLoading) {
      onSendMessage(message.trim())
      setMessage("")
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2 p-4 border-t">
      <div className="flex flex-col gap-2">
        <div className="flex gap-2">
          <Input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Escribe un mensaje..."
            disabled={isLoading}
            className="flex-1"
          />
          {onToggleBot && (
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    type="button"
                    variant={isBotEnabled ? "default" : "outline"}
                    onClick={onToggleBot}
                    className={cn(
                      "flex-shrink-0",
                      isBotEnabled && "bg-primary text-primary-foreground"
                    )}
                    aria-label={
                      isBotEnabled
                        ? "Desactivar bot de IA"
                        : "Activar bot de IA"
                    }
                  >
                    {isBotEnabled ? (
                      <Bot className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <BotOff className="h-4 w-4" aria-hidden="true" />
                    )}
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>
                    {isBotEnabled
                      ? "Desactivar bot de IA"
                      : "Activar bot de IA"}
                  </p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          )}
          <Button type="submit" disabled={isLoading || !message.trim()}>
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </form>
  )
}

