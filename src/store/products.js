const initialState = {
  categories: [],
  categoryId: "",
  productList: [],
  selectedProduct: null,
  detailProductId: null,
  detailFetchState: "NOT_FETCHED",
  detailRequestId: 0,
  total: 0,
  limit: 25,
  offset: 0,
  filter: "",
  sort: "",
  productsRequestId: 0,
  fetchState: "NOT_FETCHED",
};

const validFetchStates = new Set([
  "NOT_FETCHED",
  "FETCHING",
  "FETCHED",
  "FAILED",
]);

export function productsReducer(state = initialState, action) {
  switch (action.type) {
    case "products/SET_CATEGORIES":
      return { ...state, categories: action.payload };
    case "products/SET_CATEGORY_ID":
      return state.categoryId === action.payload
        ? state
        : { ...state, categoryId: action.payload, offset: 0 };
    case "products/START_FETCH":
      return {
        ...state,
        productsRequestId: action.payload,
        fetchState: "FETCHING",
      };
    case "products/SET_PRODUCTS":
      return state.productsRequestId !== action.payload.requestId
        ? state
        : {
            ...state,
            productList: action.payload.products,
            total: action.payload.total,
            fetchState: "FETCHED",
          };
    case "products/FAIL_FETCH":
      return state.productsRequestId !== action.payload
        ? state
        : { ...state, fetchState: "FAILED" };
    case "products/START_DETAIL_FETCH":
      return {
        ...state,
        detailProductId: action.payload.productId,
        detailRequestId: action.payload.requestId,
        detailFetchState: "FETCHING",
      };
    case "products/SET_SELECTED_PRODUCT":
      return state.detailRequestId !== action.payload.requestId
        ? state
        : {
            ...state,
            selectedProduct: action.payload.product,
            detailFetchState: "FETCHED",
          };
    case "products/FAIL_DETAIL_FETCH":
      return state.detailRequestId !== action.payload.requestId
        ? state
        : {
            ...state,
            selectedProduct: null,
            detailFetchState: "FAILED",
          };
    case "products/SET_PRODUCT_LIST":
      return { ...state, productList: action.payload };
    case "products/SET_TOTAL":
      return { ...state, total: action.payload };
    case "products/SET_FETCH_STATE":
      return validFetchStates.has(action.payload)
        ? { ...state, fetchState: action.payload }
        : state;
    case "products/SET_LIMIT":
      return { ...state, limit: action.payload };
    case "products/SET_OFFSET":
      return { ...state, offset: action.payload };
    case "products/SET_FILTER":
      return state.filter === action.payload
        ? state
        : { ...state, filter: action.payload, offset: 0 };
    case "products/SET_SORT":
      return state.sort === action.payload
        ? state
        : { ...state, sort: action.payload, offset: 0 };
    default:
      return state;
  }
}

export const setCategories = (categories) => ({
  type: "products/SET_CATEGORIES",
  payload: categories,
});
export const setCategoryId = (categoryId) => ({
  type: "products/SET_CATEGORY_ID",
  payload: categoryId ? String(categoryId) : "",
});
export const startProductsFetch = (requestId) => ({
  type: "products/START_FETCH",
  payload: requestId,
});
export const setProducts = (products, total, requestId) => ({
  type: "products/SET_PRODUCTS",
  payload: { products, total, requestId },
});
export const failProductsFetch = (requestId) => ({
  type: "products/FAIL_FETCH",
  payload: requestId,
});
export const startProductDetailFetch = (productId, requestId) => ({
  type: "products/START_DETAIL_FETCH",
  payload: { productId: String(productId), requestId },
});
export const setSelectedProduct = (product, requestId) => ({
  type: "products/SET_SELECTED_PRODUCT",
  payload: { product, requestId },
});
export const failProductDetailFetch = (requestId) => ({
  type: "products/FAIL_DETAIL_FETCH",
  payload: { requestId },
});
export const setProductList = (productList) => ({
  type: "products/SET_PRODUCT_LIST",
  payload: productList,
});
export const setTotal = (total) => ({ type: "products/SET_TOTAL", payload: total });
export const setFetchState = (fetchState) => ({
  type: "products/SET_FETCH_STATE",
  payload: fetchState,
});
export const setLimit = (limit) => ({ type: "products/SET_LIMIT", payload: limit });
export const setOffset = (offset) => ({ type: "products/SET_OFFSET", payload: offset });
export const setFilter = (filter) => ({ type: "products/SET_FILTER", payload: filter });
export const setSort = (sort) => ({ type: "products/SET_SORT", payload: sort });
