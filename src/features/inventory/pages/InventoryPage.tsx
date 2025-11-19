import { useEffect, useState } from "react"
import { Helmet } from "@/components/Helmet"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Search, Edit, Trash2, Package } from "lucide-react"
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks"
import { fetchProducts, fetchCategories } from "@/features/products/redux/productsSaga"
import {
  selectProducts,
  selectCategories,
  selectIsLoading,
} from "@/features/products/redux/productsSelectors"

export function InventoryPage() {
  const dispatch = useAppDispatch()
  const products = useAppSelector(selectProducts)
  const categories = useAppSelector(selectCategories)
  const isLoading = useAppSelector(selectIsLoading)

  const [selectedProduct, setSelectedProduct] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [stockFilter, setStockFilter] = useState("all")

  useEffect(() => {
    dispatch(fetchProducts({ lowStock: true }))
    dispatch(fetchCategories())
  }, [dispatch])

  const getStockStatus = (stock: number, minStock: number) => {
    if (stock < minStock) return "critical"
    if (stock < minStock * 1.5) return "low"
    return "ok"
  }

  // Transformar datos de la API para la UI
  const productsData = products.map((product) => ({
    id: product.id,
    name: product.name,
    category: product.category?.name || "Sin categoría",
    stock: product.stock,
    minStock: product.minStock,
    price: Number(product.price),
    image: product.image || "📦",
  }))

  const filteredProducts = productsData.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory =
      categoryFilter === "all" || product.category === categoryFilter
    
    const status = getStockStatus(product.stock, product.minStock)
    const matchesStock =
      stockFilter === "all" || status === stockFilter

    return matchesSearch && matchesCategory && matchesStock
  })

  const selectedProductData =
    selectedProduct &&
    productsData.find((p) => p.id === selectedProduct)

  return (
    <>
      <Helmet title="Inventario | Polimarket" description="Control de inventario" />
      <div className="p-6 flex flex-col gap-6">
        {/* Barra de acciones */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 flex-1">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar productos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Categoría" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas las categorías</SelectItem>
                {categories.map((cat) => (
                  <SelectItem key={cat.id} value={cat.name}>
                    {cat.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={stockFilter} onValueChange={setStockFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filtrar por stock" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todo el stock</SelectItem>
                <SelectItem value="critical">Stock crítico</SelectItem>
                <SelectItem value="low">Stock bajo</SelectItem>
                <SelectItem value="ok">Stock normal</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Agregar Producto
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Vista de tarjetas de productos */}
          <div className="lg:col-span-3">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {filteredProducts.map((product) => {
                const status = getStockStatus(product.stock, product.minStock)
                return (
                  <Card
                    key={product.id}
                    className={`cursor-pointer transition-all hover:shadow-md ${
                      selectedProduct === product.id
                        ? "ring-2 ring-primary"
                        : ""
                    } ${
                      status === "critical"
                        ? "border-red-500"
                        : status === "low"
                          ? "border-orange-500"
                          : ""
                    }`}
                    onClick={() => setSelectedProduct(product.id)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="text-4xl">{product.image}</div>
                        <Badge
                          variant={
                            status === "critical"
                              ? "destructive"
                              : status === "low"
                                ? "secondary"
                                : "default"
                          }
                        >
                          {status === "critical"
                            ? "Crítico"
                            : status === "low"
                              ? "Bajo"
                              : "OK"}
                        </Badge>
                      </div>
                      <h3 className="font-semibold mb-1">{product.name}</h3>
                      <p className="text-sm text-muted-foreground mb-2">
                        {product.category}
                      </p>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xs text-muted-foreground">Stock</p>
                          <p className="font-medium">{product.stock} unidades</p>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-muted-foreground">Precio</p>
                          <p className="font-medium">${product.price}</p>
                        </div>
                      </div>
                      <div className="flex gap-2 mt-3">
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1"
                          onClick={(e) => {
                            e.stopPropagation()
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
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>

          {/* Panel lateral derecho */}
          {selectedProductData ? (
            <Card className="lg:col-span-1">
              <CardHeader>
                <CardTitle>Detalle del Producto</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <div className="text-6xl text-center mb-4">
                  {selectedProductData.image}
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">
                    {selectedProductData.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {selectedProductData.category}
                  </p>
                </div>
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Stock actual:</span>
                    <span className="font-medium">{selectedProductData.stock}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Stock mínimo:</span>
                    <span className="font-medium">{selectedProductData.minStock}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Precio:</span>
                    <span className="font-medium">${selectedProductData.price}</span>
                  </div>
                </div>
                <div className="mt-4 p-4 bg-muted rounded-lg">
                  <h4 className="font-medium mb-2 text-sm">Stock Histórico</h4>
                  <div className="h-32 flex items-end justify-between gap-1">
                    {[30, 45, 35, 50, 40, 25, selectedProductData.stock].map(
                      (value, index) => (
                        <div
                          key={index}
                          className="flex-1 bg-primary rounded-t transition-all hover:bg-primary/80"
                          style={{ height: `${(value / 50) * 100}%` }}
                        />
                      )
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card className="lg:col-span-1">
              <CardContent className="p-6 flex flex-col items-center justify-center h-full text-center">
                <Package className="h-12 w-12 text-muted-foreground mb-4" />
                <p className="text-sm text-muted-foreground">
                  Selecciona un producto para ver los detalles
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </>
  )
}
