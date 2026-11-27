const CART_STORAGE_KEY = "shoppingCart";

export function loadCartFromStorage() {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const savedCart = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!savedCart) {
      return [];
    }

    const parsedCart = JSON.parse(savedCart);
    if (!Array.isArray(parsedCart)) {
      throw new Error("Saved shopping cart must be an array.");
    }

    return parsedCart
      .filter(
        (item) =>
          Number.isInteger(item?.count) &&
          item.count > 0 &&
          item.product &&
          (typeof item.product.id === "string" ||
            typeof item.product.id === "number"),
      )
      .map((item) => ({
        ...item,
        checked: typeof item.checked === "boolean" ? item.checked : true,
      }));
  } catch (error) {
    console.error("Could not load the saved shopping cart.", error);
    return [];
  }
}

export function saveCartToStorage(cart) {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch (error) {
    console.error("Could not save the shopping cart.", error);
  }
}

const initialState = {
  cart: loadCartFromStorage(),
  payment: {},
  address: {},
};

export function shoppingCartReducer(state = initialState, action) {
  switch (action.type) {
    case "shoppingCart/SET_CART":
      return { ...state, cart: action.payload };
    case "shoppingCart/ADD_PRODUCT": {
      const productId = String(action.payload.id);
      const existingItem = state.cart.find(
        (item) => String(item.product.id) === productId,
      );
      return {
        ...state,
        cart: existingItem
          ? state.cart.map((item) =>
              String(item.product.id) === productId
                ? { ...item, count: item.count + 1 }
                : item,
            )
          : [
              ...state.cart,
              { count: 1, checked: true, product: action.payload },
            ],
      };
    }
    case "shoppingCart/REMOVE_PRODUCT":
      return {
        ...state,
        cart: state.cart.filter(
          (item) => String(item.product.id) !== String(action.payload),
        ),
      };
    case "shoppingCart/SET_PRODUCT_COUNT":
      return {
        ...state,
        cart: state.cart
          .map((item) =>
            String(item.product.id) === String(action.payload.id)
              ? { ...item, count: Math.max(0, action.payload.count) }
              : item,
          )
          .filter((item) => item.count > 0),
      };
    case "shoppingCart/SET_PRODUCT_CHECKED":
      return {
        ...state,
        cart: state.cart.map((item) =>
          String(item.product.id) === String(action.payload.id)
            ? { ...item, checked: action.payload.checked }
            : item,
        ),
      };
    case "shoppingCart/SET_PAYMENT":
      return { ...state, payment: action.payload };
    case "shoppingCart/SET_ADDRESS":
      return { ...state, address: action.payload };
    default:
      return state;
  }
}

export const setCart = (cart) => ({
  type: "shoppingCart/SET_CART",
  payload: cart,
});
export const addProductToCart = (product) => ({
  type: "shoppingCart/ADD_PRODUCT",
  payload: product,
});
export const removeProductFromCart = (productId) => ({
  type: "shoppingCart/REMOVE_PRODUCT",
  payload: productId,
});
export const setCartProductCount = (productId, count) => ({
  type: "shoppingCart/SET_PRODUCT_COUNT",
  payload: { id: productId, count },
});
export const setCartProductChecked = (productId, checked) => ({
  type: "shoppingCart/SET_PRODUCT_CHECKED",
  payload: { id: productId, checked },
});
export const setPayment = (payment) => ({
  type: "shoppingCart/SET_PAYMENT",
  payload: payment,
});
export const setAddress = (address) => ({
  type: "shoppingCart/SET_ADDRESS",
  payload: address,
});
