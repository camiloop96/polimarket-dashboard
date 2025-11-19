import { Message } from "../types"

export const chatApi = {
  sendMessage: async (message: string): Promise<Message> => {
    // Simulación de llamada API
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          id: Date.now().toString(),
          content: `Respuesta a: "${message}"`,
          role: "assistant",
          timestamp: new Date(),
        })
      }, 1000)
    })
  },
}

