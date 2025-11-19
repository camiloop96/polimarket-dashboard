import { combineReducers } from "@reduxjs/toolkit"
import chatReducer from "@/features/chat-core/redux/chatSlice"
import integrationsReducer from "@/features/integrations/redux/integrationsSlice"
import appointmentsReducer from "@/features/appointments/redux/appointmentsSlice"
import dashboardReducer from "@/features/dashboard/redux/dashboardSlice"
import clientsReducer from "@/features/clients/redux/clientsSlice"
import productsReducer from "@/features/products/redux/productsSlice"
import suppliersReducer from "@/features/suppliers/redux/suppliersSlice"
import deliveriesReducer from "@/features/deliveries/redux/deliveriesSlice"
import sellersReducer from "@/features/sellers/redux/sellersSlice"
import reportsReducer from "@/features/reports/redux/reportsSlice"

const rootReducer = combineReducers({
  chat: chatReducer,
  integrations: integrationsReducer,
  appointments: appointmentsReducer,
  dashboard: dashboardReducer,
  clients: clientsReducer,
  products: productsReducer,
  suppliers: suppliersReducer,
  deliveries: deliveriesReducer,
  sellers: sellersReducer,
  reports: reportsReducer,
})

export default rootReducer
