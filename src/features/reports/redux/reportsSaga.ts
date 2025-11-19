import { all, call, put, takeLatest } from "redux-saga/effects"
import { PayloadAction } from "@reduxjs/toolkit"
import {
  reportsApi,
  SalesByCategory,
  MonthlyTrend,
  TopSeller,
  FilterReportDto,
} from "../api/reports.api"
import {
  setSalesByCategory,
  setMonthlyTrend,
  setTopSellers,
  setLoading,
  setError,
} from "./reportsSlice"

// Action types
const FETCH_REPORTS = "reports/fetch"

// Action creators
export const fetchReports = (filters?: FilterReportDto) => ({
  type: FETCH_REPORTS,
  payload: filters,
})

// Sagas
function* fetchSalesByCategorySaga(filters?: FilterReportDto) {
  try {
    const data: SalesByCategory[] = yield call(
      reportsApi.getSalesByCategory,
      filters
    )
    yield put(setSalesByCategory(data))
  } catch (error: any) {
    console.error("Error fetching sales by category:", error)
    yield put(setError(error.message || "Error al cargar ventas por categoría"))
  }
}

function* fetchMonthlyTrendSaga(filters?: FilterReportDto) {
  try {
    const data: MonthlyTrend[] = yield call(
      reportsApi.getMonthlyTrend,
      filters
    )
    yield put(setMonthlyTrend(data))
  } catch (error: any) {
    console.error("Error fetching monthly trend:", error)
    yield put(setError(error.message || "Error al cargar la tendencia mensual"))
  }
}

function* fetchTopSellersSaga(filters?: FilterReportDto) {
  try {
    const data: TopSeller[] = yield call(
      reportsApi.getTopSellers,
      filters,
      filters?.limit || 10
    )
    yield put(setTopSellers(data))
  } catch (error: any) {
    console.error("Error fetching top sellers:", error)
    yield put(setError(error.message || "Error al cargar los top vendedores"))
  }
}

function* fetchReportsSaga(action: PayloadAction<FilterReportDto | undefined>) {
  try {
    yield put(setLoading(true))
    yield put(setError(null))

    // Fetch all reports data in parallel
    yield all([
      call(fetchSalesByCategorySaga, action.payload),
      call(fetchMonthlyTrendSaga, action.payload),
      call(fetchTopSellersSaga, action.payload),
    ])
  } catch (error: any) {
    console.error("Error in fetchReportsSaga:", error)
    yield put(setError(error.message || "Error al cargar los reportes"))
  } finally {
    yield put(setLoading(false))
  }
}

// Watcher saga
export default function* reportsSaga() {
  yield takeLatest(FETCH_REPORTS, fetchReportsSaga)
}

