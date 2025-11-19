import { useEffect, useState } from "react"
import { Helmet } from "@/components/Helmet"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Plus, Search, Edit, Trash2, Mail, Phone, MapPin } from "lucide-react"
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks"
import { fetchClients } from "../redux/clientsSaga"
import {
  selectClients,
  selectIsLoading,
} from "../redux/clientsSelectors"

export function ClientsPage() {
  const dispatch = useAppDispatch()
  const clients = useAppSelector(selectClients)
  const isLoading = useAppSelector(selectIsLoading)

  const [searchTerm, setSearchTerm] = useState("")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [selectedClient, setSelectedClient] = useState<string | null>(null)

  useEffect(() => {
    dispatch(fetchClients())
  }, [dispatch])

  // Transformar datos de la API para la UI
  const clientsData = clients.map((client) => ({
    id: client.id,
    name: `${client.firstName} ${client.lastName}`,
    email: client.email,
    phone: client.phone,
    address: client.address,
    totalPurchases: 0, // TODO: Calcular desde ventas
    lastPurchase: new Date(client.updatedAt).toLocaleDateString("es-ES"),
    status: "activo",
    avatar: client.firstName[0] + client.lastName[0],
  }))

  const filteredClients = clientsData.filter((client) =>
    client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const selectedClientData =
    selectedClient && clientsData.find((c) => c.id === selectedClient)

  return (
    <>
      <Helmet title="Clientes | Polimarket" description="Mantenimiento de clientes" />
      <div className="p-6 flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Clientes</h1>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Nuevo Cliente
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Agregar Nuevo Cliente</DialogTitle>
              </DialogHeader>
              <div className="flex flex-col gap-4 mt-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="firstName">Nombre</Label>
                    <Input id="firstName" placeholder="Nombre" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="lastName">Apellido</Label>
                    <Input id="lastName" placeholder="Apellido" />
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="email@ejemplo.com" />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="phone">Teléfono</Label>
                  <Input id="phone" placeholder="+57 300 123 4567" />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="address">Dirección</Label>
                  <Input id="address" placeholder="Dirección completa" />
                </div>
                <div className="flex gap-2">
                  <Button onClick={() => setIsDialogOpen(false)} className="flex-1">
                    Guardar
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setIsDialogOpen(false)}
                    className="flex-1"
                  >
                    Cancelar
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Barra de búsqueda */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar clientes por nombre o email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Lista de clientes */}
          <div className="lg:col-span-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredClients.map((client) => (
                <Card
                  key={client.id}
                  className={`cursor-pointer transition-all hover:shadow-md ${
                    selectedClient === client.id ? "ring-2 ring-primary" : ""
                  }`}
                  onClick={() => setSelectedClient(client.id)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <Avatar>
                        <AvatarFallback>{client.avatar}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="font-semibold">{client.name}</h3>
                          <Badge
                            variant={
                              client.status === "activo" ? "default" : "secondary"
                            }
                          >
                            {client.status}
                          </Badge>
                        </div>
                        <div className="flex flex-col gap-1 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Mail className="h-3 w-3" />
                            <span>{client.email}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Phone className="h-3 w-3" />
                            <span>{client.phone}</span>
                          </div>
                        </div>
                        <div className="mt-3 pt-3 border-t">
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Total compras:</span>
                            <span className="font-medium">
                              ${client.totalPurchases.toLocaleString()}
                            </span>
                          </div>
                          <div className="flex justify-between text-sm mt-1">
                            <span className="text-muted-foreground">Última compra:</span>
                            <span className="font-medium">{client.lastPurchase}</span>
                          </div>
                        </div>
                        <div className="flex gap-2 mt-3">
                          <Button
                            variant="outline"
                            size="sm"
                            className="flex-1"
                            onClick={(e) => {
                              e.stopPropagation()
                              setSelectedClient(client.id)
                            }}
                          >
                            <Edit className="h-3 w-3 mr-1" />
                            Editar
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            className="flex-1"
                            onClick={(e) => {
                              e.stopPropagation()
                            }}
                          >
                            <Trash2 className="h-3 w-3 mr-1" />
                            Eliminar
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Panel de detalle */}
          {selectedClientData ? (
            <Card className="lg:col-span-1">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className="text-lg">
                      {selectedClientData.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle>{selectedClientData.name}</CardTitle>
                    <Badge
                      variant={
                        selectedClientData.status === "activo"
                          ? "default"
                          : "secondary"
                      }
                      className="mt-1"
                    >
                      {selectedClientData.status}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <div>
                  <h4 className="font-medium mb-3">Información de Contacto</h4>
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">{selectedClientData.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">{selectedClientData.phone}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                      <span className="text-sm">{selectedClientData.address}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-3">Estadísticas</h4>
                  <div className="flex flex-col gap-2">
                    <div className="p-3 bg-muted rounded-lg">
                      <p className="text-sm text-muted-foreground">Total de Compras</p>
                      <p className="text-2xl font-bold">
                        ${selectedClientData.totalPurchases.toLocaleString()}
                      </p>
                    </div>
                    <div className="p-3 bg-muted rounded-lg">
                      <p className="text-sm text-muted-foreground">Última Compra</p>
                      <p className="text-lg font-semibold">
                        {selectedClientData.lastPurchase}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1">
                    <Edit className="h-4 w-4 mr-2" />
                    Editar
                  </Button>
                  <Button variant="outline" className="flex-1">
                    Ver Historial
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card className="lg:col-span-1">
              <CardContent className="p-6 flex flex-col items-center justify-center h-full text-center">
                <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center mb-4">
                  <Mail className="h-6 w-6 text-muted-foreground" />
                </div>
                <p className="text-sm text-muted-foreground">
                  Selecciona un cliente para ver los detalles
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </>
  )
}
