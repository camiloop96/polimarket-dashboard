import { call, put, takeLatest } from "redux-saga/effects"
import { PayloadAction } from "@reduxjs/toolkit"
import {
  productsApi,
  categoriesApi,
  Product,
  Category,
  CreateProductDto,
  UpdateProductDto,
  FilterProductDto,
} from "../api/products.api"
import {
  setProducts,
  addProduct,
  updateProduct,
  removeProduct,
  setCategories,
  addCategory,
  updateCategory,
  removeCategory,
  setLoading,
  setError,
} from "./productsSlice"

// Action types
const FETCH_PRODUCTS = "products/fetch"
const FETCH_CATEGORIES = "products/fetchCategories"
const CREATE_PRODUCT = "products/create"
const UPDATE_PRODUCT = "products/update"
const DELETE_PRODUCT = "products/delete"
const UPDATE_STOCK = "products/updateStock"
const CREATE_CATEGORY = "products/createCategory"
const UPDATE_CATEGORY = "products/updateCategory"
const DELETE_CATEGORY = "products/deleteCategory"

// Action creators
export const fetchProducts = (filters?: FilterProductDto) => ({
  type: FETCH_PRODUCTS,
  payload: filters,
})

export const fetchCategories = () => ({
  type: FETCH_CATEGORIES,
})

export const createProduct = (data: CreateProductDto) => ({
  type: CREATE_PRODUCT,
  payload: data,
})

export const updateProductAction = (id: string, data: UpdateProductDto) => ({
  type: UPDATE_PRODUCT,
  payload: { id, data },
})

export const deleteProduct = (id: string) => ({
  type: DELETE_PRODUCT,
  payload: id,
})

export const updateStock = (id: string, quantity: number) => ({
  type: UPDATE_STOCK,
  payload: { id, quantity },
})

export const createCategory = (data: { name: string }) => ({
  type: CREATE_CATEGORY,
  payload: data,
})

export const updateCategoryAction = (id: string, data: { name: string }) => ({
  type: UPDATE_CATEGORY,
  payload: { id, data },
})

export const deleteCategory = (id: string) => ({
  type: DELETE_CATEGORY,
  payload: id,
})

// Sagas
function* fetchProductsSaga(action: PayloadAction<FilterProductDto | undefined>) {
  try {
    yield put(setLoading(true))
    yield put(setError(null))
    const products: Product[] = yield call(
      productsApi.getAll,
      action.payload
    )
    yield put(setProducts(products))
  } catch (error: any) {
    console.error("Error fetching products:", error)
    yield put(setError(error.message || "Error al cargar los productos"))
  } finally {
    yield put(setLoading(false))
  }
}

function* fetchCategoriesSaga() {
  try {
    yield put(setError(null))
    const categories: Category[] = yield call(categoriesApi.getAll)
    yield put(setCategories(categories))
  } catch (error: any) {
    console.error("Error fetching categories:", error)
    yield put(setError(error.message || "Error al cargar las categorías"))
  }
}

function* createProductSaga(action: PayloadAction<CreateProductDto>) {
  try {
    yield put(setLoading(true))
    yield put(setError(null))
    const product: Product = yield call(productsApi.create, action.payload)
    yield put(addProduct(product))
  } catch (error: any) {
    console.error("Error creating product:", error)
    yield put(setError(error.message || "Error al crear el producto"))
  } finally {
    yield put(setLoading(false))
  }
}

function* updateProductSaga(
  action: PayloadAction<{ id: string; data: UpdateProductDto }>
) {
  try {
    yield put(setLoading(true))
    yield put(setError(null))
    const product: Product = yield call(
      productsApi.update,
      action.payload.id,
      action.payload.data
    )
    yield put(updateProduct(product))
  } catch (error: any) {
    console.error("Error updating product:", error)
    yield put(setError(error.message || "Error al actualizar el producto"))
  } finally {
    yield put(setLoading(false))
  }
}

function* deleteProductSaga(action: PayloadAction<string>) {
  try {
    yield put(setLoading(true))
    yield put(setError(null))
    yield call(productsApi.delete, action.payload)
    yield put(removeProduct(action.payload))
  } catch (error: any) {
    console.error("Error deleting product:", error)
    yield put(setError(error.message || "Error al eliminar el producto"))
  } finally {
    yield put(setLoading(false))
  }
}

function* updateStockSaga(
  action: PayloadAction<{ id: string; quantity: number }>
) {
  try {
    yield put(setLoading(true))
    yield put(setError(null))
    const product: Product = yield call(
      productsApi.updateStock,
      action.payload.id,
      action.payload.quantity
    )
    yield put(updateProduct(product))
  } catch (error: any) {
    console.error("Error updating stock:", error)
    yield put(setError(error.message || "Error al actualizar el stock"))
  } finally {
    yield put(setLoading(false))
  }
}

function* createCategorySaga(action: PayloadAction<{ name: string }>) {
  try {
    yield put(setError(null))
    const category: Category = yield call(categoriesApi.create, action.payload)
    yield put(addCategory(category))
  } catch (error: any) {
    console.error("Error creating category:", error)
    yield put(setError(error.message || "Error al crear la categoría"))
  }
}

function* updateCategorySaga(
  action: PayloadAction<{ id: string; data: { name: string } }>
) {
  try {
    yield put(setError(null))
    const category: Category = yield call(
      categoriesApi.update,
      action.payload.id,
      action.payload.data
    )
    yield put(updateCategory(category))
  } catch (error: any) {
    console.error("Error updating category:", error)
    yield put(setError(error.message || "Error al actualizar la categoría"))
  }
}

function* deleteCategorySaga(action: PayloadAction<string>) {
  try {
    yield put(setError(null))
    yield call(categoriesApi.delete, action.payload)
    yield put(removeCategory(action.payload))
  } catch (error: any) {
    console.error("Error deleting category:", error)
    yield put(setError(error.message || "Error al eliminar la categoría"))
  }
}

// Watcher saga
export default function* productsSaga() {
  yield takeLatest(FETCH_PRODUCTS, fetchProductsSaga)
  yield takeLatest(FETCH_CATEGORIES, fetchCategoriesSaga)
  yield takeLatest(CREATE_PRODUCT, createProductSaga)
  yield takeLatest(UPDATE_PRODUCT, updateProductSaga)
  yield takeLatest(DELETE_PRODUCT, deleteProductSaga)
  yield takeLatest(UPDATE_STOCK, updateStockSaga)
  yield takeLatest(CREATE_CATEGORY, createCategorySaga)
  yield takeLatest(UPDATE_CATEGORY, updateCategorySaga)
  yield takeLatest(DELETE_CATEGORY, deleteCategorySaga)
}

