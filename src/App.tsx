import { useEffect } from "react"
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import { ChatPage } from "./features/chat-core/pages/ChatPage"
import { WhatsAppIntegrationPage } from "./features/integrations/pages/WhatsAppIntegrationPage"
import { LoginPage } from "./features/security/pages/LoginPage"
import { DashboardPage } from "./features/dashboard/pages/DashboardPage"
import { SalesPage } from "./features/sales/pages/SalesPage"
import { ClientsPage } from "./features/clients/pages/ClientsPage"
import { ProductsPage } from "./features/products/pages/ProductsPage"
import { InventoryPage } from "./features/inventory/pages/InventoryPage"
import { SuppliersPage } from "./features/suppliers/pages/SuppliersPage"
import { DeliveriesPage } from "./features/deliveries/pages/DeliveriesPage"
import { SellersPage } from "./features/sellers/pages/SellersPage"
import { ReportsPage } from "./features/reports/pages/ReportsPage"
import { SettingsPage } from "./features/settings/pages/SettingsPage"
import { ProfilePage } from "./features/profile/pages/ProfilePage"
import { DashboardLayout } from "./components/layout/DashboardLayout"
import { ProtectedRoute } from "./components/ProtectedRoute"
import { useAppDispatch } from "@/lib/store/hooks"
import { getCurrentUser } from "@/features/security/redux/securitySaga"

function App() {
  const dispatch = useAppDispatch()

  useEffect(() => {
    dispatch(getCurrentUser())
  }, [dispatch])

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/" element={<DashboardPage />} />
          <Route path="/sales" element={<SalesPage />} />
          <Route path="/clients" element={<ClientsPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/inventory" element={<InventoryPage />} />
          <Route path="/suppliers" element={<SuppliersPage />} />
          <Route path="/deliveries" element={<DeliveriesPage />} />
          <Route path="/sellers" element={<SellersPage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/chat" element={<ChatPage />} />
          <Route
            path="/integrations/whatsapp"
            element={<WhatsAppIntegrationPage />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
