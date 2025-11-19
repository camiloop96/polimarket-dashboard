import { useEffect } from "react"
import { Helmet } from "@/components/Helmet"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  TrendingUp,
  AlertTriangle,
  Package,
  Users,
  DollarSign,
  ShoppingCart,
} from "lucide-react"
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks"
import { fetchDashboardData } from "../redux/dashboardSaga"
import {
  selectMetrics,
  selectWeeklySales,
  selectRecentSales,
  selectAlerts,
  selectIsLoading,
} from "../redux/dashboardSelectors"

export function DashboardPage() {
  const dispatch = useAppDispatch()
  const metrics = useAppSelector(selectMetrics)
  const weeklySales = useAppSelector(selectWeeklySales)
  const recentSales = useAppSelector(selectRecentSales)
  const alerts = useAppSelector(selectAlerts)
  const isLoading = useAppSelector(selectIsLoading)

  useEffect(() => {
    dispatch(fetchDashboardData())
  }, [dispatch])

  // Transformar datos para la UI
  const metricsData: Array<{
    title: string
    value: string
    change: string
    icon: typeof DollarSign
    color: string
  }> = metrics
    ? [
        {
          title: "Ventas Hoy",
          value: `$${metrics.salesToday.toLocaleString()}`,
          change: "+12% vs ayer",
          icon: DollarSign,
          color: "text-green-600",
        },
        {
          title: "Stock Crítico",
          value: metrics.criticalStock.toString(),
          change: "Productos bajo mínimo",
          icon: Package,
          color: "text-red-600",
        },
        {
          title: "Entregas Pendientes",
          value: metrics.pendingDeliveries.toString(),
          change: "Requieren atención",
          icon: ShoppingCart,
          color: "text-orange-600",
        },
        {
          title: "Vendedores Activos",
          value: metrics.activeSellers.toString(),
          change: "En línea ahora",
          icon: Users,
          color: "text-blue-600",
        },
      ]
    : []

  const weeklySalesData = weeklySales.length > 0
    ? weeklySales.map((sale) => {
        const date = new Date(sale.date)
        const dayNames = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"]
        return {
          day: dayNames[date.getDay()],
          sales: Number(sale.total) || 0,
        }
      })
    : []

  const recentSalesData = recentSales.map((sale) => ({
    id: sale.id,
    date: new Date(sale.createdAt).toLocaleDateString("es-ES"),
    client: `${sale.client.firstName} ${sale.client.lastName}`,
    total: `$${sale.total.toLocaleString()}`,
    status: sale.status === "completed" ? "Completada" : "Pendiente",
  }))

  const maxSales = weeklySalesData.length > 0
    ? Math.max(...weeklySalesData.map((d) => d.sales))
    : 1 // Usar 1 en lugar de 0 para evitar división por cero

  return (
    <>
      <Helmet title="Dashboard | Polimarket" description="Panel principal" />
      <div className="p-6 flex flex-col gap-6">
        {/* Métricas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {metricsData.map((metric) => {
            const Icon = metric.icon
            return (
              <Card key={metric.title}>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {metric.title}
                  </CardTitle>
                  <Icon className={`h-4 w-4 ${metric.color}`} />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{metric.value}</div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {metric.change}
                  </p>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Gráfico de ventas semanales */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Ventas Semanales</CardTitle>
            </CardHeader>
            <CardContent>
              {weeklySalesData.length > 0 ? (
                <div className="h-[300px] flex items-end justify-between gap-2">
                  {weeklySalesData.map((day) => (
                    <div
                      key={day.day}
                      className="flex-1 flex flex-col items-center gap-2"
                    >
                      <div className="w-full flex flex-col items-center justify-end h-full">
                        <div
                          className="w-full bg-primary rounded-t transition-all hover:bg-primary/80 min-h-[4px]"
                          style={{
                            height: `${Math.max((day.sales / maxSales) * 100, 2)}%`,
                          }}
                        />
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {day.day}
                      </span>
                      <span className="text-xs font-medium">
                        ${(day.sales / 1000).toFixed(0)}k
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="h-[300px] flex items-center justify-center">
                  <p className="text-sm text-muted-foreground">
                    No hay datos disponibles
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Alertas urgentes */}
          <Card>
            <CardHeader>
              <CardTitle>Alertas Urgentes</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              {alerts.map((alert) => (
                <div
                  key={alert.id}
                  className={`p-3 rounded-lg border ${
                    alert.type === "urgent"
                      ? "bg-red-50 border-red-200"
                      : alert.type === "warning"
                        ? "bg-orange-50 border-orange-200"
                        : "bg-blue-50 border-blue-200"
                  }`}
                >
                  <div className="flex items-start gap-2">
                    <AlertTriangle
                      className={`h-4 w-4 mt-0.5 ${
                        alert.type === "urgent"
                          ? "text-red-600"
                          : alert.type === "warning"
                            ? "text-orange-600"
                            : "text-blue-600"
                      }`}
                    />
                    <p className="text-sm">{alert.message}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Tabla de últimas ventas */}
        <Card>
          <CardHeader>
            <CardTitle>Últimas Ventas</CardTitle>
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
                  {recentSalesData.map((sale) => (
                    <tr key={sale.id} className="border-b hover:bg-muted/50">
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
          </CardContent>
        </Card>
      </div>
    </>
  )
}
