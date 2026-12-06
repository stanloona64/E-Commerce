const initialState = {
  user: {},
  addressList: [],
  creditCards: [],
  roles: [],
  favorites: [],
  theme: "",
  language: "",
};

export function clientReducer(state = initialState, action) {
  switch (action.type) {
    case "client/SET_USER":
      return { ...state, user: action.payload };
    case "client/SET_ADDRESS_LIST":
      return { ...state, addressList: action.payload };
    case "client/SET_CREDIT_CARDS":
      return { ...state, creditCards: action.payload };
    case "client/SET_ROLES":
      return { ...state, roles: action.payload };
    case "client/SET_FAVORITES":
      return { ...state, favorites: action.payload };
    case "client/SET_THEME":
      return { ...state, theme: action.payload };
    case "client/SET_LANGUAGE":
      return { ...state, language: action.payload };
    default:
      return state;
  }
}

export const setUser = (user) => ({ type: "client/SET_USER", payload: user });
export const setAddressList = (addressList) => ({
  type: "client/SET_ADDRESS_LIST",
  payload: addressList,
});
export const setCreditCards = (creditCards) => ({
  type: "client/SET_CREDIT_CARDS",
  payload: creditCards,
});
export const setRoles = (roles) => ({ type: "client/SET_ROLES", payload: roles });
export const setFavorites = (favorites) => ({
  type: "client/SET_FAVORITES",
  payload: favorites,
});
export const setTheme = (theme) => ({ type: "client/SET_THEME", payload: theme });
export const setLanguage = (language) => ({
  type: "client/SET_LANGUAGE",
  payload: language,
});
