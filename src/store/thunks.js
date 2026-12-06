import { api } from "../services/api.js";
import catalogApi from "../services/catalogApi.js";
import { setAddressList, setCreditCards, setRoles } from "./client.js";
import { fetchFakeStoreProductById } from "../utils/fakeStoreProducts.js";
import {
  isHiddenCatalogCategory,
  normalizeCatalogProduct,
} from "../utils/catalogProductRules.js";
import {
  failProductDetailFetch,
  failProductsFetch,
  setCategories,
  setProducts,
  setSelectedProduct,
  startProductDetailFetch,
  startProductsFetch,
} from "./products.js";

let rolesRequest;
let rolesLoaded = false;
let categoriesRequest;
let categoriesLoaded = false;
let productsRequestId = 0;
let detailRequestId = 0;

export function fetchRolesIfNeeded() {
  return async (dispatch, getState) => {
    const storedRoles = getState().client.roles;
    if (rolesLoaded || storedRoles.length > 0) {
      rolesLoaded = true;
      return storedRoles;
    }

    if (!rolesRequest) {
      rolesRequest = api
        .get("/roles")
        .then(({ data }) => {
          if (!Array.isArray(data)) {
            throw new Error("Roles API response must be an array.");
          }
          dispatch(setRoles(data));
          rolesLoaded = true;
          return data;
        })
        .finally(() => {
          rolesRequest = undefined;
        });
    }

    return rolesRequest;
  };
}

export function fetchCategoriesIfNeeded() {
  return async (dispatch, getState) => {
    const storedCategories = getState().products.categories;
    if (categoriesLoaded || storedCategories.length > 0) {
      categoriesLoaded = true;
      return storedCategories;
    }

    if (!categoriesRequest) {
      categoriesRequest = catalogApi
        .get("/categories")
        .then(({ data }) => {
          if (!Array.isArray(data)) {
            throw new Error("Categories API response must be an array.");
          }

          const categories = data.filter((category) => !isHiddenCatalogCategory(category)).map((category) => {
            const gender =
              category.gender === "k"
                ? "kadin"
                : category.gender === "e"
                  ? "erkek"
                  : category.gender;
            const rating = Number(category.rating);
            if (
              !category.id ||
              typeof category.title !== "string" ||
              typeof category.img !== "string" ||
              !Number.isFinite(rating) ||
              !["kadin", "erkek"].includes(gender)
            ) {
              throw new Error("Categories API response contains an invalid category.");
            }

            return {
              id: category.id,
              name: category.title,
              image: category.img,
              rating,
              gender,
            };
          });

          dispatch(setCategories(categories));
          categoriesLoaded = true;
          return categories;
        })
        .finally(() => {
          categoriesRequest = undefined;
        });
    }

    return categoriesRequest;
  };
}

export function fetchProducts(parameters = {}) {
  return async (dispatch, getState) => {
    const requestId = ++productsRequestId;
    dispatch(startProductsFetch(requestId));

    try {
      await dispatch(fetchCategoriesIfNeeded());
      const { data } = await catalogApi.get("/products", {
        params: {
          ...(parameters.category ? { category: parameters.category } : {}),
          ...(parameters.filter?.trim()
            ? { filter: parameters.filter.trim() }
            : {}),
          ...(parameters.sort ? { sort: parameters.sort } : {}),
          limit: parameters.limit ?? 25,
          offset: parameters.offset ?? 0,
        },
      });
      if (
        !Array.isArray(data?.products) ||
        !Number.isFinite(Number(data.total))
      ) {
        throw new Error("Products API response must contain products and total.");
      }

      const categories = getState().products.categories;
      const products = data.products
        .map((product) => normalizeCatalogProduct(product, categories))
        .filter(
          (product) =>
            product &&
            (!parameters.category ||
              String(product.category_id) === String(parameters.category)),
        );
      const removedCount = data.products.length - products.length;
      const total = Math.max(0, Number(data.total) - removedCount);
      dispatch(setProducts(products, total, requestId));
      return products;
    } catch (error) {
      dispatch(failProductsFetch(requestId));
      throw error;
    }
  };
}

export function fetchProductById(productId) {
  return async (dispatch, getState) => {
    const requestId = ++detailRequestId;
    dispatch(startProductDetailFetch(productId, requestId));

    try {
      if (String(productId).startsWith("fakestore-")) {
        const product = await fetchFakeStoreProductById(productId);
        dispatch(setSelectedProduct(product, requestId));
        return product;
      }

      await dispatch(fetchCategoriesIfNeeded());
      const { data } = await catalogApi.get(`/products/${productId}`);
      if (!data || String(data.id) !== String(productId)) {
        throw new Error("Product API returned an invalid product.");
      }

      const product = normalizeCatalogProduct(
        data,
        getState().products.categories,
      );
      if (!product) {
        throw new Error("This catalog product is unavailable.");
      }

      dispatch(setSelectedProduct(product, requestId));
      return product;
    } catch (error) {
      dispatch(failProductDetailFetch(requestId));
      throw error;
    }
  };
}

export function fetchUserAddresses() {
  return async (dispatch) => {
    const { data } = await api.get("/user/address");
    if (!Array.isArray(data)) {
      throw new Error("User address API response must be an array.");
    }

    dispatch(setAddressList(data));
    return data;
  };
}

export function createUserAddress(address) {
  return async (dispatch, getState) => {
    const { data } = await api.post("/user/address", address);
    dispatch(setAddressList([...getState().client.addressList, data]));
    return data;
  };
}

export function updateUserAddress(address) {
  return async (dispatch, getState) => {
    const { data } = await api.put("/user/address", address);
    dispatch(
      setAddressList(
        getState().client.addressList.map((savedAddress) =>
          savedAddress.id === data.id ? data : savedAddress,
        ),
      ),
    );
    return data;
  };
}

export function deleteUserAddress(addressId) {
  return async (dispatch, getState) => {
    await api.delete(`/user/address/${addressId}`);
    dispatch(
      setAddressList(
        getState().client.addressList.filter(
          (address) => address.id !== addressId,
        ),
      ),
    );
  };
}

export function fetchUserCards() {
  return async (dispatch) => {
    const { data } = await api.get("/user/card");
    if (!Array.isArray(data)) {
      throw new Error("User card API response must be an array.");
    }

    dispatch(setCreditCards(data));
    return data;
  };
}

export function createUserCard(card) {
  return async (dispatch, getState) => {
    const { data } = await api.post("/user/card", card);
    dispatch(setCreditCards([data, ...getState().client.creditCards]));
    return data;
  };
}

export function updateUserCard(card) {
  return async (dispatch, getState) => {
    const { data } = await api.put("/user/card", card);
    dispatch(
      setCreditCards(
        getState().client.creditCards.map((savedCard) =>
          savedCard.id === data.id ? data : savedCard,
        ),
      ),
    );
    return data;
  };
}

export function deleteUserCard(cardId) {
  return async (dispatch, getState) => {
    await api.delete(`/user/card/${cardId}`);
    dispatch(
      setCreditCards(
        getState().client.creditCards.filter((card) => card.id !== cardId),
      ),
    );
  };
}

export function createOrder(order) {
  return async () => {
    const { data } = await api.post("/order", order);
    return data;
  };
}

export function fetchPreviousOrders() {
  return async () => {
    const { data } = await api.get("/order");
    if (!Array.isArray(data)) {
      throw new Error("Order history API response must be an array.");
    }
    return data;
  };
}
