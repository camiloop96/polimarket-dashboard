import { all } from "redux-saga/effects"
import integrationsSaga from "@/features/integrations/redux/integrationsSaga"
import appointmentsSaga from "@/features/appointments/redux/appointmentsSaga"
import dashboardSaga from "@/features/dashboard/redux/dashboardSaga"
import clientsSaga from "@/features/clients/redux/clientsSaga"
import productsSaga from "@/features/products/redux/productsSaga"
import suppliersSaga from "@/features/suppliers/redux/suppliersSaga"
import deliveriesSaga from "@/features/deliveries/redux/deliveriesSaga"
import sellersSaga from "@/features/sellers/redux/sellersSaga"
import reportsSaga from "@/features/reports/redux/reportsSaga"

export default function* rootSaga() {
  yield all([
    integrationsSaga(),
    appointmentsSaga(),
    dashboardSaga(),
    clientsSaga(),
    productsSaga(),
    suppliersSaga(),
    deliveriesSaga(),
    sellersSaga(),
    reportsSaga(),
  ])
}
