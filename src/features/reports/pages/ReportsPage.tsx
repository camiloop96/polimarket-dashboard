import { useEffect, useState } from "react"
import { Helmet } from "@/components/Helmet"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Download, FileText, Printer } from "lucide-react"
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks"
import { fetchReports } from "../redux/reportsSaga"
import {
  selectSalesByCategory,
  selectMonthlyTrend,
  selectTopSellers,
  selectIsLoading,
} from "../redux/reportsSelectors"

const categoryColors = [
  "bg-blue-500",
  "bg-green-500",
  "bg-yellow-500",
  "bg-purple-500",
  "bg-red-500",
  "bg-orange-500",
]

export function ReportsPage() {
  const dispatch = useAppDispatch()
  const salesByCategoryData = useAppSelector(selectSalesByCategory)
  const monthlyTrendData = useAppSelector(selectMonthlyTrend)
  const topSellersData = useAppSelector(selectTopSellers)
  const isLoading = useAppSelector(selectIsLoading)

  const [startDate, setStartDate] = useState("")
  const [endDate, setEndDate] = useState("")
  const [sellerId, setSellerId] = useState("all")
  const [categoryId, setCategoryId] = useState("all")

  useEffect(() => {
    // Cargar reportes iniciales sin filtros
    dispatch(fetchReports())
  }, [dispatch])

  const handleGenerateReport = () => {
    const filters: any = {}
    if (startDate) filters.startDate = startDate
    if (endDate) filters.endDate = endDate
    if (sellerId && sellerId !== "all") filters.sellerId = sellerId
    if (categoryId && categoryId !== "all") filters.categoryId = categoryId
    dispatch(fetchReports(Object.keys(filters).length > 0 ? filters : undefined))
  }

  // Transformar datos de la API para la UI
  // Calcular porcentajes para ventas por categoría
  const totalSalesByCategory = salesByCategoryData.reduce(
    (sum, item) => sum + Number(item.total),
    0
  )

  const salesByCategory = salesByCategoryData.map((item, index) => ({
    category: item.name,
    value: totalSalesByCategory > 0
      ? Math.round((Number(item.total) / totalSalesByCategory) * 100)
      : 0,
    total: Number(item.total),
    color: categoryColors[index % categoryColors.length],
  }))

  // Transformar monthly trend - convertir fechas a meses abreviados
  const monthlyTrend = monthlyTrendData.map((item) => {
    // El backend puede devolver month como fecha ISO o como string
    let date: Date
    if (typeof item.month === 'string' && item.month.includes('T')) {
      date = new Date(item.month)
    } else if (typeof item.month === 'string') {
      // Si es un string simple como "Ene", usarlo directamente
      const monthNames = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"]
      const monthIndex = monthNames.indexOf(item.month)
      if (monthIndex !== -1) {
        return {
          month: item.month,
          sales: Number(item.total || item.sales || 0),
        }
      }
      date = new Date()
    } else {
      date = new Date()
    }
    const monthNames = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"]
    return {
      month: monthNames[date.getMonth()] || item.month,
      sales: Number(item.total || item.sales || 0),
    }
  })

  const topSellers = topSellersData.map((seller) => ({
    name: seller.name,
    sales: Number(seller.total),
  }))

  const maxSales = monthlyTrend.length > 0
    ? Math.max(...monthlyTrend.map((d) => d.sales))
    : 0
  const maxSellerSales = topSellers.length > 0
    ? Math.max(...topSellers.map((s) => s.sales))
    : 0

  // Datos mock para la tabla (por ahora)
  const reportData: Array<{ id: string; date: string; type: string; period: string }> = []

  return (
    <>
      <Helmet title="Reportes | Polimarket" description="Generación de reportes" />
      <div className="p-6 flex flex-col gap-6">
        {/* Filtros superiores */}
        <Card>
          <CardHeader>
            <CardTitle>Filtros de Reporte</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <Input
                  type="date"
                  className="w-auto"
                  placeholder="Fecha desde"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                />
                <span className="text-muted-foreground">hasta</span>
                <Input
                  type="date"
                  className="w-auto"
                  placeholder="Fecha hasta"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                />
              </div>
              <Select value={sellerId} onValueChange={setSellerId}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Vendedor" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos</SelectItem>
                  {/* TODO: Cargar vendedores desde Redux */}
                </SelectContent>
              </Select>
              <Select value={categoryId} onValueChange={setCategoryId}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Categoría" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas</SelectItem>
                  {/* TODO: Cargar categorías desde Redux */}
                </SelectContent>
              </Select>
              <Button onClick={handleGenerateReport}>Generar Reporte</Button>
            </div>
          </CardContent>
        </Card>

        {/* Sección de gráficos */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Ventas por categoría (pie chart) */}
          <Card>
            <CardHeader>
              <CardTitle>Ventas por Categoría</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-4">
                {salesByCategory.length > 0 ? (
                  salesByCategory.map((item) => (
                    <div key={item.category} className="flex items-center gap-4">
                      <div className="w-24">
                        <div className="flex items-center gap-2">
                          <div className={`w-4 h-4 rounded ${item.color}`} />
                          <span className="text-sm font-medium">{item.category}</span>
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="w-full bg-muted rounded-full h-4">
                          <div
                            className={`h-4 rounded-full ${item.color} transition-all`}
                            style={{ width: `${item.value}%` }}
                          />
                        </div>
                      </div>
                      <span className="text-sm font-medium w-12 text-right">
                        {item.value}%
                      </span>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground text-center py-4">
                    No hay datos disponibles
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Tendencia mensual (line chart) */}
          <Card>
            <CardHeader>
              <CardTitle>Tendencia Mensual</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] flex items-end justify-between gap-2">
                {monthlyTrend.length > 0 ? (
                  monthlyTrend.map((data) => (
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
                    No hay datos disponibles
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Top vendedores (bar chart) */}
        <Card>
          <CardHeader>
            <CardTitle>Top Vendedores</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] flex items-end justify-between gap-4">
              {topSellers.length > 0 ? (
                topSellers.map((seller) => (
                <div
                  key={seller.name}
                  className="flex-1 flex flex-col items-center gap-2"
                >
                  <div className="w-full flex flex-col items-center justify-end h-full">
                    <div
                      className="w-full bg-primary rounded-t transition-all hover:bg-primary/80"
                      style={{
                        height: `${(seller.sales / maxSellerSales) * 100}%`,
                      }}
                    />
                  </div>
                  <span className="text-xs text-muted-foreground text-center">
                    {seller.name.split(" ")[0]}
                  </span>
                  <span className="text-xs font-medium">
                    ${(seller.sales / 1000).toFixed(0)}k
                  </span>
                </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground text-center w-full py-4">
                  No hay datos disponibles
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Tabla de datos exportables */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Datos Detallados</CardTitle>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <FileText className="h-4 w-4 mr-2" />
                  PDF
                </Button>
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Excel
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
                      Tipo
                    </th>
                    <th className="text-left p-2 text-sm font-medium text-muted-foreground">
                      Período
                    </th>
                    <th className="text-left p-2 text-sm font-medium text-muted-foreground">
                      Acciones
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {reportData.map((report) => (
                    <tr
                      key={report.id}
                      className="border-b hover:bg-muted/50 transition-colors"
                    >
                      <td className="p-2 text-sm font-medium">{report.id}</td>
                      <td className="p-2 text-sm text-muted-foreground">
                        {report.date}
                      </td>
                      <td className="p-2 text-sm">{report.type}</td>
                      <td className="p-2 text-sm">{report.period}</td>
                      <td className="p-2">
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm">
                            Ver
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Download className="h-3 w-3" />
                          </Button>
                        </div>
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
