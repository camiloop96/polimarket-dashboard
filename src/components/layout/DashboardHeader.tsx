import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ProfileDropdown } from "./ProfileDropdown"

interface DashboardHeaderProps {
  onMenuClick: () => void
  title?: string
  userName?: string
  userEmail?: string
}

export function DashboardHeader({
  onMenuClick,
  title,
  userName,
  userEmail,
}: DashboardHeaderProps) {
  return (
    <header className="h-16 border-b bg-card flex items-center justify-between px-6">
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={onMenuClick}
          aria-label="Toggle menu"
        >
          <Menu className="h-5 w-5" />
        </Button>
        {title && <h1 className="text-xl font-semibold">{title}</h1>}
      </div>
      <div className="flex items-center gap-4">
        <ProfileDropdown userName={userName} userEmail={userEmail} />
      </div>
    </header>
  )
}
