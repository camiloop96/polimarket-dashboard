import { useEffect, useState } from "react"
import { Helmet } from "@/components/Helmet"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { UserCheck, UserX, Edit, Plus, CheckCircle, XCircle } from "lucide-react"
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks"
import { fetchSellers, fetchSellerPerformance, updateSellerAction } from "../redux/sellersSaga"
import {
  selectSellers,
  selectSellerPerformance,
  selectIsLoading,
} from "../redux/sellersSelectors"

export function SellersPage() {
  const dispatch = useAppDispatch()
  const sellers = useAppSelector(selectSellers)
  const performanceData = useAppSelector(selectSellerPerformance)
  const isLoading = useAppSelector(selectIsLoading)

  const [selectedSeller, setSelectedSeller] = useState<string | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  useEffect(() => {
    dispatch(fetchSellers())
  }, [dispatch])

  useEffect(() => {
    if (selectedSeller) {
      dispatch(fetchSellerPerformance(selectedSeller))
    }
  }, [dispatch, selectedSeller])

  // Transformar datos de la API para la UI
  const sellersData = sellers.map((seller) => ({
    id: seller.id,
    name: `${seller.firstName} ${seller.lastName}`,
    email: seller.email,
    phone: seller.phone,
    sales: 0, // TODO: Calcular desde ventas
    status: seller.status,
    avatar: seller.photo || seller.firstName[0] + seller.lastName[0],
    commissionRate: Number(seller.commissionRate),
  }))

  const activeSellers = sellersData.filter((s) => s.status === "active")
  const pendingSellers = sellersData.filter((s) => s.status === "pending")
  const inactiveSellers = sellersData.filter((s) => s.status === "inactive")

  const allSellers = [...activeSellers, ...pendingSellers, ...inactiveSellers]
  const selectedSellerData =
    selectedSeller && allSellers.find((s) => s.id === selectedSeller)

  // Transformar performance data para la UI
  // Si no hay datos de performance, usar mocks
  const performanceDataUI = performanceData.length > 0
    ? performanceData.map((data) => ({
        month: data.month,
        sales: data.sales,
      }))
    : [
        { month: "Ene", sales: 12000 },
        { month: "Feb", sales: 15000 },
        { month: "Mar", sales: 18000 },
        { month: "Abr", sales: 22000 },
        { month: "May", sales: 25000 },
        { month: "Jun", sales: 28000 },
      ]

  const maxSales = performanceDataUI.length > 0
    ? Math.max(...performanceDataUI.map((d) => d.sales))
    : 30000

  const handleAuthorize = () => {
    if (selectedSeller) {
      dispatch(updateSellerAction(selectedSeller, { status: "active" }))
    }
  }

  const handleDeactivate = () => {
    if (selectedSeller) {
      dispatch(updateSellerAction(selectedSeller, { status: "inactive" }))
    }
  }

  return (
    <>
      <Helmet title="Vendedores | Polimarket" description="Gestión de vendedores" />
      <div className="p-6 flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Vendedores</h1>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Nuevo Vendedor
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Registrar Nuevo Vendedor</DialogTitle>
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
                  <Label htmlFor="document">Documento</Label>
                  <Input id="document" placeholder="Número de documento" />
                </div>
                <Button onClick={() => setIsDialogOpen(false)}>Registrar</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Lista de vendedores */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle>Vendedores</CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="active" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="active">Activos</TabsTrigger>
                  <TabsTrigger value="pending">Pendientes</TabsTrigger>
                  <TabsTrigger value="history">Historial</TabsTrigger>
                </TabsList>
                <TabsContent value="active" className="mt-4">
                  <div className="flex flex-col gap-3">
                    {activeSellers.map((seller) => (
                      <div
                        key={seller.id}
                        className={`p-3 border rounded-lg cursor-pointer transition-all hover:bg-muted/50 ${
                          selectedSeller === seller.id
                            ? "ring-2 ring-primary bg-muted"
                            : ""
                        }`}
                        onClick={() => setSelectedSeller(seller.id)}
                      >
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarFallback>{seller.avatar}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <p className="font-medium text-sm">{seller.name}</p>
                            <p className="text-xs text-muted-foreground">
                              ${seller.sales.toLocaleString()}
                            </p>
                          </div>
                          <Badge variant="default">
                            <UserCheck className="h-3 w-3 mr-1" />
                            Activo
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>
                <TabsContent value="pending" className="mt-4">
                  <div className="flex flex-col gap-3">
                    {pendingSellers.map((seller) => (
                      <div
                        key={seller.id}
                        className={`p-3 border rounded-lg cursor-pointer transition-all hover:bg-muted/50 ${
                          selectedSeller === seller.id
                            ? "ring-2 ring-primary bg-muted"
                            : ""
                        }`}
                        onClick={() => setSelectedSeller(seller.id)}
                      >
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarFallback>{seller.avatar}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <p className="font-medium text-sm">{seller.name}</p>
                            <p className="text-xs text-muted-foreground">
                              Pendiente autorización
                            </p>
                          </div>
                          <Badge variant="secondary">
                            <UserX className="h-3 w-3 mr-1" />
                            Pendiente
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>
                <TabsContent value="history" className="mt-4">
                  <div className="flex flex-col gap-3">
                    {inactiveSellers.map((seller) => (
                      <div
                        key={seller.id}
                        className={`p-3 border rounded-lg cursor-pointer transition-all hover:bg-muted/50 ${
                          selectedSeller === seller.id
                            ? "ring-2 ring-primary bg-muted"
                            : ""
                        }`}
                        onClick={() => setSelectedSeller(seller.id)}
                      >
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarFallback>{seller.avatar}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <p className="font-medium text-sm">{seller.name}</p>
                            <p className="text-xs text-muted-foreground">
                              Inactivo
                            </p>
                          </div>
                          <Badge variant="secondary">
                            <UserX className="h-3 w-3 mr-1" />
                            Inactivo
                          </Badge>
                        </div>
                      </div>
                    ))}
                    {inactiveSellers.length === 0 && (
                      <p className="text-sm text-muted-foreground text-center py-4">
                        No hay vendedores en el historial
                      </p>
                    )}
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          {/* Detalle y métricas */}
          {selectedSellerData && (
            <Card className="lg:col-span-2">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-16 w-16">
                      <AvatarFallback className="text-lg">
                        {selectedSellerData.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle>{selectedSellerData.name}</CardTitle>
                      <p className="text-sm text-muted-foreground">
                        {selectedSellerData.email}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {selectedSellerData.status === "pending" && (
                      <Button variant="outline" size="sm" onClick={handleAuthorize}>
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Autorizar
                      </Button>
                    )}
                    <Button variant="outline" size="sm">
                      <Edit className="h-4 w-4 mr-2" />
                      Editar
                    </Button>
                    {selectedSellerData.status === "active" && (
                      <Button variant="outline" size="sm" onClick={handleDeactivate}>
                        <XCircle className="h-4 w-4 mr-2" />
                        Desactivar
                      </Button>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="flex flex-col gap-6">
                <div>
                  <h4 className="font-medium mb-3">Métricas del Mes</h4>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="p-4 bg-muted rounded-lg">
                      <p className="text-sm text-muted-foreground">Ventas</p>
                      <p className="text-2xl font-bold">
                        ${selectedSellerData.sales.toLocaleString()}
                      </p>
                    </div>
                    <div className="p-4 bg-muted rounded-lg">
                      <p className="text-sm text-muted-foreground">Transacciones</p>
                      <p className="text-2xl font-bold">45</p>
                    </div>
                    <div className="p-4 bg-muted rounded-lg">
                      <p className="text-sm text-muted-foreground">Promedio</p>
                      <p className="text-2xl font-bold">
                        ${Math.round(selectedSellerData.sales / 45).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-3">Rendimiento Mensual</h4>
                  <div className="h-48 flex items-end justify-between gap-2">
                    {performanceDataUI.length > 0 ? (
                      performanceDataUI.map((data) => (
                        <div
                          key={data.month}
                          className="flex-1 flex flex-col items-center gap-2"
                        >
                          <div className="w-full flex flex-col items-center justify-end h-full">
                            <div
                              className="w-full bg-primary rounded-t transition-all hover:bg-primary/80"
                              style={{
                                height: `${(data.sales / maxSales) * 100}%`,
                              }}
                            />
                          </div>
                          <span className="text-xs text-muted-foreground">
                            {data.month}
                          </span>
                          <span className="text-xs font-medium">
                            ${(data.sales / 1000).toFixed(0)}k
                          </span>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-muted-foreground text-center w-full py-4">
                        No hay datos de rendimiento disponibles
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
