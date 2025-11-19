import { useLocation, useNavigate } from "react-router-dom"
import {
  LayoutDashboard,
  ShoppingCart,
  Users,
  Package,
  Warehouse,
  Truck,
  PackageCheck,
  UserCheck,
  FileText,
  Settings,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface NavItem {
  id: string
  label: string
  icon: React.ReactNode
  path: string
}

interface DashboardSidebarProps {
  isCollapsed: boolean
  onToggle: () => void
}

export function DashboardSidebar({
  isCollapsed,
  onToggle,
}: DashboardSidebarProps) {
  const location = useLocation()
  const navigate = useNavigate()

  const navItems: NavItem[] = [
    {
      id: "dashboard",
      label: "Inicio",
      icon: <LayoutDashboard className="h-5 w-5" />,
      path: "/",
    },
    {
      id: "sales",
      label: "Ventas",
      icon: <ShoppingCart className="h-5 w-5" />,
      path: "/sales",
    },
    {
      id: "clients",
      label: "Clientes",
      icon: <Users className="h-5 w-5" />,
      path: "/clients",
    },
    {
      id: "products",
      label: "Productos",
      icon: <Package className="h-5 w-5" />,
      path: "/products",
    },
    {
      id: "inventory",
      label: "Inventario",
      icon: <Warehouse className="h-5 w-5" />,
      path: "/inventory",
    },
    {
      id: "suppliers",
      label: "Proveedores",
      icon: <Truck className="h-5 w-5" />,
      path: "/suppliers",
    },
    {
      id: "deliveries",
      label: "Entregas",
      icon: <PackageCheck className="h-5 w-5" />,
      path: "/deliveries",
    },
    {
      id: "sellers",
      label: "Vendedores",
      icon: <UserCheck className="h-5 w-5" />,
      path: "/sellers",
    },
    {
      id: "reports",
      label: "Reportes",
      icon: <FileText className="h-5 w-5" />,
      path: "/reports",
    },
    {
      id: "settings",
      label: "Configuración",
      icon: <Settings className="h-5 w-5" />,
      path: "/settings",
    },
  ]

  const isActive = (path: string) => {
    if (path === "/") {
      return location.pathname === "/"
    }
    return location.pathname.startsWith(path)
  }

  return (
    <aside
      className={cn(
        "h-screen bg-card border-r transition-all duration-300 flex flex-col",
        isCollapsed ? "w-16" : "w-64"
      )}
    >
      <div
        className={cn(
          "h-16 border-b flex items-center",
          isCollapsed ? "justify-center" : "justify-start px-4"
        )}
      >
        {isCollapsed ? (
          <div className="w-full h-full flex items-center justify-center">
            <span className="font-bold text-lg bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              P
            </span>
          </div>
        ) : (
          <span className="font-bold text-lg bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            Polimarket
          </span>
        )}
      </div>
      <nav className="flex-1 p-2 flex flex-col gap-1">
        {navItems.map((item) => (
          <Button
            key={item.id}
            variant={isActive(item.path) ? "default" : "ghost"}
            onClick={() => navigate(item.path)}
            className={cn(
              "justify-start",
              isCollapsed && "justify-center px-2"
            )}
            title={isCollapsed ? item.label : undefined}
          >
            {item.icon}
            {!isCollapsed && (
              <span className="ml-3 text-sm">{item.label}</span>
            )}
          </Button>
        ))}
      </nav>
    </aside>
  )
}
