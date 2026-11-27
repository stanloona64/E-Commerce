import { applyMiddleware, combineReducers, legacy_createStore } from "redux";
import { thunk } from "redux-thunk";
import { createLogger } from "redux-logger";
import { clientReducer } from "./client.js";
import { productsReducer } from "./products.js";
import { saveCartToStorage, shoppingCartReducer } from "./shoppingCart.js";

const rootReducer = combineReducers({
  client: clientReducer,
  products: productsReducer,
  shoppingCart: shoppingCartReducer,
});

const middleware = [thunk];
if (import.meta.env.DEV) {
  middleware.push(createLogger());
}

export const store = legacy_createStore(
  rootReducer,
  applyMiddleware(...middleware),
);

let lastCart = store.getState().shoppingCart.cart;
store.subscribe(() => {
  const cart = store.getState().shoppingCart.cart;
  if (cart !== lastCart) {
    lastCart = cart;
    saveCartToStorage(cart);
  }
});
