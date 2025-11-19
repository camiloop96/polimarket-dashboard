import { useEffect, useState } from "react"
import { Helmet } from "@/components/Helmet"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Search, Edit, Trash2, Package, DollarSign, Tag } from "lucide-react"
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks"
import { fetchProducts, fetchCategories } from "../redux/productsSaga"
import {
  selectProducts,
  selectCategories,
  selectIsLoading,
} from "../redux/productsSelectors"

export function ProductsPage() {
  const dispatch = useAppDispatch()
  const products = useAppSelector(selectProducts)
  const categories = useAppSelector(selectCategories)
  const isLoading = useAppSelector(selectIsLoading)

  const [searchTerm, setSearchTerm] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null)

  useEffect(() => {
    dispatch(fetchProducts())
    dispatch(fetchCategories())
  }, [dispatch])

  // Transformar datos de la API para la UI
  const productsData = products.map((product) => ({
    id: product.id,
    name: product.name,
    category: product.category?.name || "Sin categoría",
    price: Number(product.price),
    cost: Number(product.cost || 0),
    stock: product.stock,
    sku: product.sku || "N/A",
    description: product.description || "",
    image: product.image || "📦",
  }))

  const filteredProducts = productsData.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory =
      categoryFilter === "all" || product.category === categoryFilter
    return matchesSearch && matchesCategory
  })

  const selectedProductData =
    selectedProduct && productsData.find((p) => p.id === selectedProduct)

  return (
    <>
      <Helmet title="Productos | Polimarket" description="Catálogo de productos" />
      <div className="p-6 flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Productos</h1>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Nuevo Producto
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Agregar Nuevo Producto</DialogTitle>
              </DialogHeader>
              <div className="flex flex-col gap-4 mt-4">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="name">Nombre del Producto</Label>
                  <Input id="name" placeholder="Nombre" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="category">Categoría</Label>
                    <Select>
                      <SelectTrigger id="category">
                        <SelectValue placeholder="Seleccionar categoría" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((cat) => (
                          <SelectItem key={cat.id} value={cat.id}>
                            {cat.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="sku">SKU</Label>
                    <Input id="sku" placeholder="PROD-XXX" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="price">Precio de Venta</Label>
                    <Input id="price" type="number" placeholder="0.00" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="cost">Costo</Label>
                    <Input id="cost" type="number" placeholder="0.00" />
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="stock">Stock Inicial</Label>
                  <Input id="stock" type="number" placeholder="0" />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="description">Descripción</Label>
                  <Input id="description" placeholder="Descripción del producto" />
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

        {/* Barra de búsqueda y filtros */}
        <div className="flex items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar productos por nombre o SKU..."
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
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Lista de productos */}
          <div className="lg:col-span-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredProducts.map((product) => (
                <Card
                  key={product.id}
                  className={`cursor-pointer transition-all hover:shadow-md ${
                    selectedProduct === product.id ? "ring-2 ring-primary" : ""
                  }`}
                  onClick={() => setSelectedProduct(product.id)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="text-4xl">{product.image}</div>
                      <Badge variant="outline">{product.category}</Badge>
                    </div>
                    <h3 className="font-semibold mb-1">{product.name}</h3>
                    <p className="text-xs text-muted-foreground mb-3">
                      {product.sku}
                    </p>
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <p className="text-xs text-muted-foreground">Precio</p>
                        <p className="font-semibold">${product.price}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Stock</p>
                        <p className="font-semibold">{product.stock} unidades</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Margen</p>
                        <p className="font-semibold text-green-600">
                          {Math.round(((product.price - product.cost) / product.price) * 100)}%
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1"
                        onClick={(e) => {
                          e.stopPropagation()
                          setSelectedProduct(product.id)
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
              ))}
            </div>
          </div>

          {/* Panel de detalle */}
          {selectedProductData ? (
            <Card className="lg:col-span-1">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="text-5xl">{selectedProductData.image}</div>
                  <div>
                    <CardTitle>{selectedProductData.name}</CardTitle>
                    <Badge variant="outline" className="mt-1">
                      {selectedProductData.category}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <div>
                  <h4 className="font-medium mb-3">Información del Producto</h4>
                  <div className="flex flex-col gap-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">SKU:</span>
                      <span className="text-sm font-medium">
                        {selectedProductData.sku}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Precio:</span>
                      <span className="text-sm font-medium">
                        ${selectedProductData.price}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Costo:</span>
                      <span className="text-sm font-medium">
                        ${selectedProductData.cost}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Stock:</span>
                      <span className="text-sm font-medium">
                        {selectedProductData.stock} unidades
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Margen:</span>
                      <span className="text-sm font-medium text-green-600">
                        {Math.round(
                          ((selectedProductData.price - selectedProductData.cost) /
                            selectedProductData.price) *
                            100
                        )}
                        %
                      </span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-2">Descripción</h4>
                  <p className="text-sm text-muted-foreground">
                    {selectedProductData.description}
                  </p>
                </div>

                <div className="p-4 bg-muted rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Valor en Inventario</span>
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <p className="text-2xl font-bold">
                    $
                    {(
                      selectedProductData.cost * selectedProductData.stock
                    ).toLocaleString()}
                  </p>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1">
                    <Edit className="h-4 w-4 mr-2" />
                    Editar
                  </Button>
                  <Button variant="outline" className="flex-1">
                    <Tag className="h-4 w-4 mr-2" />
                    Gestión
                  </Button>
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
