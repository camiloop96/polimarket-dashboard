import { useEffect, useState } from "react"
import { Helmet } from "@/components/Helmet"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MapPin, CheckCircle, Clock, AlertCircle, Package } from "lucide-react"
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks"
import { fetchDeliveries, markAsDelivered } from "../redux/deliveriesSaga"
import {
  selectDeliveries,
  selectIsLoading,
} from "../redux/deliveriesSelectors"

// Mapeo de estados de la API a estados de la UI
const mapStatusToUI = (status: string): string => {
  const statusMap: Record<string, string> = {
    pending: "pendiente",
    in_transit: "en_camino",
    delivered: "entregado",
    problem: "problema",
    cancelled: "cancelado",
  }
  return statusMap[status] || status
}

const mapStatusToAPI = (status: string): string | undefined => {
  const statusMap: Record<string, string> = {
    all: "",
    pendiente: "pending",
    en_camino: "in_transit",
    entregado: "delivered",
    problema: "problem",
  }
  return statusMap[status] || undefined
}

const getStatusIcon = (status: string) => {
  const uiStatus = mapStatusToUI(status)
  switch (uiStatus) {
    case "pendiente":
      return <Clock className="h-4 w-4 text-orange-600" />
    case "en_camino":
      return <Package className="h-4 w-4 text-blue-600" />
    case "entregado":
      return <CheckCircle className="h-4 w-4 text-green-600" />
    case "problema":
      return <AlertCircle className="h-4 w-4 text-red-600" />
    default:
      return <Clock className="h-4 w-4" />
  }
}

const getStatusBadge = (status: string) => {
  const uiStatus = mapStatusToUI(status)
  switch (uiStatus) {
    case "pendiente":
      return <Badge variant="secondary">Pendiente</Badge>
    case "en_camino":
      return <Badge variant="default">En Camino</Badge>
    case "entregado":
      return <Badge className="bg-green-600">Entregado</Badge>
    case "problema":
      return <Badge variant="destructive">Problema</Badge>
    default:
      return <Badge>{uiStatus}</Badge>
  }
}

export function DeliveriesPage() {
  const dispatch = useAppDispatch()
  const deliveries = useAppSelector(selectDeliveries)
  const isLoading = useAppSelector(selectIsLoading)

  const [statusFilter, setStatusFilter] = useState("all")
  const [selectedDelivery, setSelectedDelivery] = useState<string | null>(null)

  useEffect(() => {
    const apiStatus = mapStatusToAPI(statusFilter)
    dispatch(fetchDeliveries(apiStatus ? { status: apiStatus } : undefined))
  }, [dispatch, statusFilter])

  // Transformar datos de la API para la UI
  const deliveriesData = deliveries.map((delivery) => ({
    id: delivery.id,
    client: delivery.client
      ? `${delivery.client.firstName} ${delivery.client.lastName}`
      : "Cliente desconocido",
    address: delivery.address,
    city: delivery.city || "",
    status: mapStatusToUI(delivery.status),
    statusApi: delivery.status,
    date: new Date(delivery.createdAt).toLocaleDateString("es-ES"),
    deliveredAt: delivery.deliveredAt
      ? new Date(delivery.deliveredAt).toLocaleDateString("es-ES")
      : null,
    products: delivery.sale?.saleNumber
      ? [`Venta ${delivery.sale.saleNumber}`]
      : ["Sin productos asociados"],
    notes: delivery.notes,
    problemDescription: delivery.problemDescription,
  }))

  const filteredDeliveries =
    statusFilter === "all"
      ? deliveriesData
      : deliveriesData.filter((d) => d.status === statusFilter)

  const selectedDeliveryData =
    selectedDelivery &&
    deliveriesData.find((d) => d.id === selectedDelivery)

  const handleMarkAsDelivered = () => {
    if (selectedDelivery) {
      dispatch(markAsDelivered(selectedDelivery))
    }
  }

  return (
    <>
      <Helmet title="Entregas | Polimarket" description="Gestión de entregas" />
      <div className="p-6 flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Entregas</h1>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[200px]">
              <SelectValue placeholder="Filtrar por estado" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos los estados</SelectItem>
              <SelectItem value="pendiente">Pendiente</SelectItem>
              <SelectItem value="en_camino">En Camino</SelectItem>
              <SelectItem value="entregado">Entregado</SelectItem>
              <SelectItem value="problema">Problema</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Vista de mapa simplificado */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Mapa de Entregas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[400px] bg-muted rounded-lg flex items-center justify-center relative">
                {/* Mapa simplificado con puntos */}
                <div className="absolute inset-0 p-8">
                  {filteredDeliveries.map((delivery, index) => {
                    const positions = [
                      { top: "20%", left: "30%" },
                      { top: "40%", left: "60%" },
                      { top: "60%", left: "25%" },
                      { top: "80%", left: "70%" },
                    ]
                    const pos = positions[index % positions.length]
                    const statusColors = {
                      pendiente: "bg-orange-500",
                      en_camino: "bg-blue-500",
                      entregado: "bg-green-500",
                      problema: "bg-red-500",
                    }
                    return (
                      <div
                        key={delivery.id}
                        className="absolute cursor-pointer"
                        style={{ top: pos.top, left: pos.left }}
                        onClick={() => setSelectedDelivery(delivery.id)}
                      >
                        <div
                          className={`w-4 h-4 rounded-full ${statusColors[delivery.status as keyof typeof statusColors]} border-2 border-white shadow-lg`}
                        />
                      </div>
                    )
                  })}
                </div>
                <div className="text-center text-muted-foreground">
                  <MapPin className="h-12 w-12 mx-auto mb-2" />
                  <p>Mapa de entregas</p>
                  <p className="text-sm">Haz clic en los puntos para ver detalles</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Lista de entregas */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle>Lista de Entregas</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-2">
              {filteredDeliveries.map((delivery) => (
                <div
                  key={delivery.id}
                  className={`p-3 border rounded-lg cursor-pointer transition-all hover:bg-muted/50 ${
                    selectedDelivery === delivery.id
                      ? "ring-2 ring-primary bg-muted"
                      : ""
                  }`}
                  onClick={() => setSelectedDelivery(delivery.id)}
                >
                  <div className="flex items-start justify-between mb-1">
                    <span className="font-medium text-sm">{delivery.id}</span>
                    {getStatusIcon(delivery.status)}
                  </div>
                  <p className="text-xs text-muted-foreground mb-1">
                    {delivery.client}
                  </p>
                  {getStatusBadge(delivery.status)}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Panel de detalle */}
        {selectedDeliveryData && (
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Detalle de Entrega: {selectedDeliveryData.id}</CardTitle>
                {selectedDeliveryData.status !== "entregado" && (
                  <Button onClick={handleMarkAsDelivered}>
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Marcar como Entregado
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium mb-3">Información del Cliente</h4>
                  <div className="flex flex-col gap-2">
                    <div>
                      <p className="text-sm text-muted-foreground">Cliente</p>
                      <p className="font-medium">{selectedDeliveryData.client}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Dirección</p>
                      <p className="font-medium">{selectedDeliveryData.address}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Fecha</p>
                      <p className="font-medium">{selectedDeliveryData.date}</p>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium mb-3">Productos</h4>
                  <div className="flex flex-col gap-2">
                    {selectedDeliveryData.products.length > 0 ? (
                      selectedDeliveryData.products.map((product, index) => (
                        <div
                          key={index}
                          className="p-2 bg-muted rounded-lg text-sm"
                        >
                          {product}
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-muted-foreground">
                        No hay productos asociados
                      </p>
                    )}
                  </div>
                  {selectedDeliveryData.problemDescription && (
                    <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                      <p className="text-sm font-medium text-red-800 mb-1">
                        Problema reportado:
                      </p>
                      <p className="text-sm text-red-700">
                        {selectedDeliveryData.problemDescription}
                      </p>
                    </div>
                  )}
                  <div className="mt-4">
                    <h4 className="font-medium mb-3">Timeline de Progreso</h4>
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-green-500" />
                        <span className="text-sm">Pedido creado - {selectedDeliveryData.date}</span>
                      </div>
                      {selectedDeliveryData.status !== "pendiente" && (
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-blue-500" />
                          <span className="text-sm">En preparación</span>
                        </div>
                      )}
                      {selectedDeliveryData.status === "en_camino" && (
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-blue-500" />
                          <span className="text-sm">En camino</span>
                        </div>
                      )}
                      {selectedDeliveryData.status === "entregado" && (
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-green-500" />
                          <span className="text-sm">
                            Entregado - {selectedDeliveryData.deliveredAt || "N/A"}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </>
  )
}
