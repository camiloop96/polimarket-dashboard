import { useState } from "react"
import { Helmet } from "@/components/Helmet"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Search, Download, Printer, Filter } from "lucide-react"

export function SalesPage() {
  const mockClients: Array<{ id: string; name: string }> = []
  const mockProducts: Array<{ id: string; name: string; price: number; stock: number }> = []
  const recentSales: Array<{
    id: string
    date: string
    client: string
    total: string
    status: string
    seller: string
  }> = []

  const [selectedClient, setSelectedClient] = useState("")
  const [selectedProduct, setSelectedProduct] = useState("")
  const [quantity, setQuantity] = useState("")
  const [cart, setCart] = useState<Array<{ product: string; quantity: number; price: number }>>([])

  const addToCart = () => {
    if (selectedProduct && quantity) {
      const product = mockProducts.find((p) => p.id === selectedProduct)
      if (product) {
        setCart([
          ...cart,
          {
            product: product.name,
            quantity: parseInt(quantity),
            price: product.price,
          },
        ])
        setSelectedProduct("")
        setQuantity("")
      }
    }
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <>
      <Helmet title="Ventas | Polimarket" description="Gestión de ventas" />
      <div className="p-6 flex flex-col gap-6">
        {/* Toolbar superior */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Nueva Venta
            </Button>
            <div className="flex items-center gap-2">
              <Input
                type="date"
                className="w-auto"
                placeholder="Fecha desde"
              />
              <Input
                type="date"
                className="w-auto"
                placeholder="Fecha hasta"
              />
            </div>
            <Select>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filtrar por vendedor" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="1">Carlos Vendedor</SelectItem>
                <SelectItem value="2">Ana Vendedor</SelectItem>
                <SelectItem value="3">Luis Vendedor</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              Filtros
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Formulario rápido de venta */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle>Nueva Venta Rápida</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor="client">Cliente</Label>
                <Select value={selectedClient} onValueChange={setSelectedClient}>
                  <SelectTrigger id="client">
                    <SelectValue placeholder="Seleccionar cliente" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockClients.map((client) => (
                      <SelectItem key={client.id} value={client.id}>
                        {client.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="product">Producto</Label>
                <Select value={selectedProduct} onValueChange={setSelectedProduct}>
                  <SelectTrigger id="product">
                    <SelectValue placeholder="Seleccionar producto" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockProducts.map((product) => (
                      <SelectItem key={product.id} value={product.id}>
                        {product.name} - ${product.price}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="quantity">Cantidad</Label>
                <Input
                  id="quantity"
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  placeholder="Cantidad"
                />
              </div>

              <Button onClick={addToCart} className="w-full">
                <Plus className="h-4 w-4 mr-2" />
                Agregar al Carrito
              </Button>

              {cart.length > 0 && (
                <div className="mt-4 p-4 bg-muted rounded-lg">
                  <h4 className="font-medium mb-2">Carrito</h4>
                  <div className="flex flex-col gap-2">
                    {cart.map((item, index) => (
                      <div
                        key={index}
                        className="flex justify-between text-sm"
                      >
                        <span>
                          {item.product} x {item.quantity}
                        </span>
                        <span>${item.price * item.quantity}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-2 pt-2 border-t flex justify-between font-bold">
                    <span>Total:</span>
                    <span>${total}</span>
                  </div>
                  <Button className="w-full mt-4">Procesar Venta</Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Tabla de ventas recientes */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Ventas Recientes</CardTitle>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Exportar
                  </Button>
                  <Button variant="outline" size="sm">
                    <Printer className="h-4 w-4 mr-2" />
                    Imprimir
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-2 text-sm font-medium text-muted-foreground">
                        ID
                      </th>
                      <th className="text-left p-2 text-sm font-medium text-muted-foreground">
                        Fecha
                      </th>
                      <th className="text-left p-2 text-sm font-medium text-muted-foreground">
                        Cliente
                      </th>
                      <th className="text-left p-2 text-sm font-medium text-muted-foreground">
                        Total
                      </th>
                      <th className="text-left p-2 text-sm font-medium text-muted-foreground">
                        Estado
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentSales.map((sale) => (
                      <tr
                        key={sale.id}
                        className="border-b hover:bg-muted/50 transition-colors"
                      >
                        <td className="p-2 text-sm font-medium">{sale.id}</td>
                        <td className="p-2 text-sm text-muted-foreground">
                          {sale.date}
                        </td>
                        <td className="p-2 text-sm">{sale.client}</td>
                        <td className="p-2 text-sm font-medium">{sale.total}</td>
                        <td className="p-2">
                          <Badge
                            variant={
                              sale.status === "Completada"
                                ? "default"
                                : "secondary"
                            }
                          >
                            {sale.status}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Resumen de totales */}
              <div className="mt-6 p-4 bg-muted rounded-lg">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm text-muted-foreground">
                      Total de ventas (últimos 30 días)
                    </p>
                    <p className="text-2xl font-bold">$45,230</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Ventas del día</p>
                    <p className="text-xl font-semibold">$6,650</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  )
}
