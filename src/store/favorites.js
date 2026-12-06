import { setFavorites } from "./client.js";

function getFavoritesStorageKey(user) {
  const identity = user?.id ?? user?.email;
  if (!identity) {
    throw new Error("A signed-in user is required to manage favorites.");
  }
  return `ecommerce-favorites:${String(identity).trim().toLowerCase()}`;
}

function getProductKey(product) {
  return `${product.source || "catalog"}:${product.id}`;
}

export function loadUserFavorites(user) {
  return (dispatch) => {
    const key = getFavoritesStorageKey(user);
    try {
      const savedFavorites = localStorage.getItem(key);
      const favorites = savedFavorites ? JSON.parse(savedFavorites) : [];
      if (!Array.isArray(favorites)) {
        throw new Error("Saved favorites must be an array.");
      }
      dispatch(setFavorites(favorites));
      return favorites;
    } catch (error) {
      console.error("Could not load saved favorites.", error);
      throw error;
    }
  };
}

export function toggleUserFavorite(user, product) {
  return (dispatch, getState) => {
    const key = getFavoritesStorageKey(user);
    const favorites = getState().client.favorites;
    const productKey = getProductKey(product);
    const exists = favorites.some(
      (favorite) => getProductKey(favorite) === productKey,
    );
    const updatedFavorites = exists
      ? favorites.filter(
          (favorite) => getProductKey(favorite) !== productKey,
        )
      : [...favorites, product];

    try {
      localStorage.setItem(key, JSON.stringify(updatedFavorites));
      dispatch(setFavorites(updatedFavorites));
      return !exists;
    } catch (error) {
      console.error("Could not save favorites.", error);
      throw error;
    }
  };
}
