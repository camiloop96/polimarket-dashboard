import { call, put, takeLatest, all } from "redux-saga/effects"
import { dashboardApi } from "../api/dashboard.api"
import {
  setMetrics,
  setWeeklySales,
  setRecentSales,
  setAlerts,
  setLoading,
  setError,
} from "./dashboardSlice"

// Action types
const FETCH_DASHBOARD_DATA = "dashboard/fetch"

// Action creator
export const fetchDashboardData = () => ({
  type: FETCH_DASHBOARD_DATA,
})

// Sagas
function* fetchMetricsSaga() {
  try {
    const metrics = yield call(dashboardApi.getMetrics)
    yield put(setMetrics(metrics))
  } catch (error: any) {
    console.error("Error fetching metrics:", error)
    yield put(setError(error.message || "Error al cargar las métricas"))
  }
}

function* fetchWeeklySalesSaga() {
  try {
    const weeklySales = yield call(dashboardApi.getWeeklySales)
    yield put(setWeeklySales(weeklySales))
  } catch (error: any) {
    console.error("Error fetching weekly sales:", error)
    yield put(setError(error.message || "Error al cargar las ventas semanales"))
  }
}

function* fetchRecentSalesSaga() {
  try {
    const recentSales = yield call(dashboardApi.getRecentSales)
    yield put(setRecentSales(recentSales))
  } catch (error: any) {
    console.error("Error fetching recent sales:", error)
    yield put(setError(error.message || "Error al cargar las ventas recientes"))
  }
}

function* fetchAlertsSaga() {
  try {
    const alerts = yield call(dashboardApi.getAlerts)
    yield put(setAlerts(alerts))
  } catch (error: any) {
    console.error("Error fetching alerts:", error)
    yield put(setError(error.message || "Error al cargar las alertas"))
  }
}

function* fetchDashboardDataSaga() {
  try {
    yield put(setLoading(true))
    yield put(setError(null))
    
    // Fetch all dashboard data in parallel
    yield all([
      call(fetchMetricsSaga),
      call(fetchWeeklySalesSaga),
      call(fetchRecentSalesSaga),
      call(fetchAlertsSaga),
    ])
  } catch (error: any) {
    console.error("Error in fetchDashboardDataSaga:", error)
    yield put(setError(error.message || "Error al cargar los datos del dashboard"))
  } finally {
    yield put(setLoading(false))
  }
}

// Watcher saga
export default function* dashboardSaga() {
  yield takeLatest(FETCH_DASHBOARD_DATA, fetchDashboardDataSaga)
}

