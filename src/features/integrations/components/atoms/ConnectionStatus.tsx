import { CheckCircle2, XCircle } from "lucide-react"

interface ConnectionStatusProps {
  isConnected: boolean
  phoneNumber?: string
}

export function ConnectionStatus({
  isConnected,
  phoneNumber,
}: ConnectionStatusProps) {
  return (
    <div className="flex items-center gap-3">
      {isConnected ? (
        <>
          <CheckCircle2 className="h-6 w-6 text-green-500" />
          <div className="flex flex-col gap-1">
            <span className="font-semibold">Conectado</span>
            {phoneNumber && (
              <span className="text-sm text-muted-foreground">
                {phoneNumber}
              </span>
            )}
          </div>
        </>
      ) : (
        <>
          <XCircle className="h-6 w-6 text-red-500" />
          <span className="font-semibold">No conectado</span>
        </>
      )}
    </div>
  )
}

