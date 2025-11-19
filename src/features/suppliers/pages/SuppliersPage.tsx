import { useEffect, useState } from "react"
import { Helmet } from "@/components/Helmet"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Star, Phone, Mail, Package, Plus, ShoppingCart, History } from "lucide-react"
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks"
import { fetchSuppliers, fetchSupplierOrders } from "../redux/suppliersSaga"
import {
  selectSuppliers,
  selectSupplierOrders,
  selectIsLoading,
} from "../redux/suppliersSelectors"

export function SuppliersPage() {
  const dispatch = useAppDispatch()
  const suppliers = useAppSelector(selectSuppliers)
  const orders = useAppSelector(selectSupplierOrders)
  const isLoading = useAppSelector(selectIsLoading)

  const [selectedSupplier, setSelectedSupplier] = useState<string | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  useEffect(() => {
    dispatch(fetchSuppliers())
  }, [dispatch])

  useEffect(() => {
    if (selectedSupplier) {
      dispatch(fetchSupplierOrders(selectedSupplier))
    }
  }, [dispatch, selectedSupplier])

  // Transformar datos de la API para la UI
  const suppliersData = suppliers.map((supplier) => ({
    id: supplier.id,
    name: supplier.name,
    rating: Number(supplier.rating),
    productsSupplied: supplier.orders?.length || 0,
    contact: supplier.contactName || supplier.phone || "N/A",
    email: supplier.email || "N/A",
    phone: supplier.phone || "N/A",
    address: supplier.address || "N/A",
    status: "activo", // TODO: Agregar campo status a la entidad
  }))

  const selectedSupplierData =
    selectedSupplier &&
    suppliersData.find((s) => s.id === selectedSupplier)

  // Transformar órdenes para la UI
  const ordersData = orders.map((order) => ({
    id: order.id,
    orderNumber: order.orderNumber,
    date: new Date(order.createdAt).toLocaleDateString("es-ES"),
    products: order.items?.map((item) => item.productName) || [],
    total: `$${Number(order.total).toLocaleString()}`,
    status: order.status === "received" ? "Completado" : order.status === "pending" ? "Pendiente" : order.status === "ordered" ? "Ordenado" : "Cancelado",
  }))

  return (
    <>
      <Helmet title="Proveedores | Polimarket" description="Gestión de proveedores" />
      <div className="p-6 flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Proveedores</h1>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Nuevo Proveedor
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Agregar Proveedor</DialogTitle>
              </DialogHeader>
              <div className="flex flex-col gap-4 mt-4">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="name">Nombre</Label>
                  <Input id="name" placeholder="Nombre del proveedor" />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="contact">Contacto</Label>
                  <Input id="contact" placeholder="Teléfono" />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="email@ejemplo.com" />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="products">Productos</Label>
                  <Input id="products" placeholder="Productos que suministra" />
                </div>
                <Button onClick={() => setIsDialogOpen(false)}>Guardar</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Lista izquierda de proveedores */}
          <div className="lg:col-span-1 flex flex-col gap-3">
            {suppliersData.map((supplier) => (
              <Card
                key={supplier.id}
                className={`cursor-pointer transition-all hover:shadow-md ${
                  selectedSupplier === supplier.id
                    ? "ring-2 ring-primary"
                    : ""
                }`}
                onClick={() => setSelectedSupplier(supplier.id)}
              >
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold">{supplier.name}</h3>
                    <Badge
                      variant={
                        supplier.status === "activo" ? "default" : "secondary"
                      }
                    >
                      {supplier.status}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3 w-3 ${
                          i < Math.floor(supplier.rating)
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                    <span className="text-xs text-muted-foreground ml-1">
                      {supplier.rating}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Package className="h-4 w-4" />
                    <span>{supplier.productsSupplied} productos</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Detalle derecho */}
          {selectedSupplierData && (
            <Card className="lg:col-span-2">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>{selectedSupplierData.name}</CardTitle>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <ShoppingCart className="h-4 w-4 mr-2" />
                      Nuevo Pedido
                    </Button>
                    <Button variant="outline" size="sm">
                      <Phone className="h-4 w-4 mr-2" />
                      Contactar
                    </Button>
                    <Button variant="outline" size="sm">
                      <History className="h-4 w-4 mr-2" />
                      Historial
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="flex flex-col gap-6">
                <div>
                  <h4 className="font-medium mb-3">Información de Contacto</h4>
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      <span>{selectedSupplierData.phone}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <span>{selectedSupplierData.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                      <span>Calificación: {selectedSupplierData.rating}/5</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-3">Historial de Pedidos</h4>
                  <div className="flex flex-col gap-2">
                    {ordersData.length > 0 ? (
                      ordersData.map((order) => (
                      <div
                        key={order.id}
                        className="p-3 border rounded-lg hover:bg-muted/50 transition-colors"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-medium text-sm">{order.id}</span>
                          <Badge
                            variant={
                              order.status === "Completado"
                                ? "default"
                                : "secondary"
                            }
                          >
                            {order.status}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground mb-1">
                          {order.date}
                        </p>
                        <p className="text-sm mb-1">
                          {order.products.join(", ")}
                        </p>
                        <p className="text-sm font-medium">{order.total}</p>
                      </div>
                      ))
                    ) : (
                      <p className="text-sm text-muted-foreground text-center py-4">
                        No hay pedidos registrados
                      </p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </>
  )
}
