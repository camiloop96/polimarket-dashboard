import { useState } from "react"
import { Helmet } from "@/components/Helmet"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import {
  User,
  Building2,
  Bell,
  Shield,
  CreditCard,
  Save,
  X,
  RotateCcw,
} from "lucide-react"

export function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile")
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    sms: true,
  })

  const settingsTabs = [
    { id: "profile", label: "Perfil", icon: User },
    { id: "company", label: "Empresa", icon: Building2 },
    { id: "notifications", label: "Notificaciones", icon: Bell },
    { id: "security", label: "Seguridad", icon: Shield },
    { id: "billing", label: "Facturación", icon: CreditCard },
  ]

  return (
    <>
      <Helmet title="Configuración | Polimarket" description="Ajustes del sistema" />
      <div className="p-6 flex flex-col gap-6">
        <h1 className="text-2xl font-bold">Configuración</h1>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Menú lateral de settings */}
          <Card className="lg:col-span-1">
            <CardContent className="p-0">
              <div className="flex flex-col">
                {settingsTabs.map((tab) => {
                  const Icon = tab.icon
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center gap-3 px-4 py-3 text-left transition-colors ${
                        activeTab === tab.id
                          ? "bg-primary text-primary-foreground"
                          : "hover:bg-muted"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      <span className="text-sm font-medium">{tab.label}</span>
                    </button>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Formularios contextuales */}
          <Card className="lg:col-span-3">
            <CardHeader>
              <CardTitle>
                {settingsTabs.find((t) => t.id === activeTab)?.label}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {activeTab === "profile" && (
                <div className="flex flex-col gap-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="firstName">Nombre</Label>
                      <Input id="firstName" defaultValue="Juan" />
                    </div>
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="lastName">Apellido</Label>
                      <Input id="lastName" defaultValue="Pérez" />
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" defaultValue="juan@polimarket.com" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="phone">Teléfono</Label>
                    <Input id="phone" defaultValue="+57 300 123 4567" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="bio">Biografía</Label>
                    <Textarea
                      id="bio"
                      placeholder="Escribe algo sobre ti..."
                      rows={4}
                    />
                  </div>
                </div>
              )}

              {activeTab === "company" && (
                <div className="flex flex-col gap-6">
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="companyName">Nombre de la Empresa</Label>
                    <Input id="companyName" defaultValue="Polimarket S.A.S" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="nit">NIT</Label>
                    <Input id="nit" defaultValue="900123456-1" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="address">Dirección</Label>
                    <Input id="address" defaultValue="Calle 123 #45-67, Bogotá" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="phone">Teléfono</Label>
                      <Input id="phone" defaultValue="+57 1 234 5678" />
                    </div>
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" defaultValue="contacto@polimarket.com" />
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "notifications" && (
                <div className="flex flex-col gap-6">
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex flex-col gap-1">
                      <Label htmlFor="email-notif">Notificaciones por Email</Label>
                      <p className="text-sm text-muted-foreground">
                        Recibe notificaciones importantes por correo
                      </p>
                    </div>
                    <Switch
                      id="email-notif"
                      checked={notifications.email}
                      onCheckedChange={(checked) =>
                        setNotifications({ ...notifications, email: checked })
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex flex-col gap-1">
                      <Label htmlFor="push-notif">Notificaciones Push</Label>
                      <p className="text-sm text-muted-foreground">
                        Recibe notificaciones en tiempo real
                      </p>
                    </div>
                    <Switch
                      id="push-notif"
                      checked={notifications.push}
                      onCheckedChange={(checked) =>
                        setNotifications({ ...notifications, push: checked })
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex flex-col gap-1">
                      <Label htmlFor="sms-notif">Notificaciones SMS</Label>
                      <p className="text-sm text-muted-foreground">
                        Recibe alertas importantes por SMS
                      </p>
                    </div>
                    <Switch
                      id="sms-notif"
                      checked={notifications.sms}
                      onCheckedChange={(checked) =>
                        setNotifications({ ...notifications, sms: checked })
                      }
                    />
                  </div>
                </div>
              )}

              {activeTab === "security" && (
                <div className="flex flex-col gap-6">
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="currentPassword">Contraseña Actual</Label>
                    <Input id="currentPassword" type="password" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="newPassword">Nueva Contraseña</Label>
                    <Input id="newPassword" type="password" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="confirmPassword">Confirmar Contraseña</Label>
                    <Input id="confirmPassword" type="password" />
                  </div>
                  <div className="p-4 bg-muted rounded-lg">
                    <p className="text-sm font-medium mb-2">Autenticación de dos factores</p>
                    <p className="text-sm text-muted-foreground mb-4">
                      Añade una capa extra de seguridad a tu cuenta
                    </p>
                    <Button variant="outline" size="sm">
                      Activar 2FA
                    </Button>
                  </div>
                </div>
              )}

              {activeTab === "billing" && (
                <div className="flex flex-col gap-6">
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium mb-2">Plan Actual</h4>
                    <p className="text-2xl font-bold mb-1">Plan Empresarial</p>
                    <p className="text-sm text-muted-foreground">$99/mes</p>
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="cardNumber">Número de Tarjeta</Label>
                    <Input id="cardNumber" placeholder="1234 5678 9012 3456" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="expiry">Fecha de Expiración</Label>
                      <Input id="expiry" placeholder="MM/YY" />
                    </div>
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="cvv">CVV</Label>
                      <Input id="cvv" placeholder="123" />
                    </div>
                  </div>
                  <div className="p-4 bg-muted rounded-lg">
                    <h4 className="font-medium mb-2">Próximo Pago</h4>
                    <p className="text-sm text-muted-foreground">
                      Tu próxima factura será generada el 1 de febrero de 2025
                    </p>
                  </div>
                </div>
              )}

              {/* Botones de acción */}
              <div className="flex gap-2 mt-6 pt-6 border-t">
                <Button>
                  <Save className="h-4 w-4 mr-2" />
                  Guardar Cambios
                </Button>
                <Button variant="outline">
                  <X className="h-4 w-4 mr-2" />
                  Cancelar
                </Button>
                <Button variant="outline">
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Restablecer
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  )
}
