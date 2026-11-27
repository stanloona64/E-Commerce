import { api, setAuthToken } from "../services/api.js";
import { setUser } from "./client.js";

let verificationPromise;

export function login(credentials, rememberMe) {
  return async (dispatch) => {
    try {
      const { data } = await api.post("/login", credentials);
      const token =
        data?.token ?? data?.access_token ?? data?.accessToken ?? data?.user?.token;
      const user = data?.user ?? data?.data?.user ?? data?.data ?? data;

      if (!token || !user) {
        throw new Error("Login response did not include a token and user.");
      }

      if (rememberMe && token) {
        localStorage.setItem("token", token);
      } else {
        localStorage.removeItem("token");
      }

      setAuthToken(token);
      dispatch(setUser(user));
      return user;
    } catch (error) {
      throw new Error(
        error.response?.data?.message ||
          error.response?.data?.error ||
          "Login failed. Check your email and password, then try again.",
      );
    }
  };
}

export function verifySession() {
  return (dispatch) => {
    if (verificationPromise) {
      return verificationPromise;
    }

    verificationPromise = (async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        setAuthToken(null);
        dispatch(setUser({}));
        return null;
      }

      setAuthToken(token);
      try {
        const { data } = await api.get("/verify");
        const renewedToken = data?.token;
        const user = data?.user ?? data;
        if (!renewedToken || !user) {
          throw new Error("Session verification response was incomplete.");
        }

        localStorage.setItem("token", renewedToken);
        setAuthToken(renewedToken);
        dispatch(setUser(user));
        return user;
      } catch (error) {
        if ([401, 403].includes(error.response?.status)) {
          localStorage.removeItem("token");
          setAuthToken(null);
          dispatch(setUser({}));
          return null;
        }
        throw error;
      }
    })().finally(() => {
      verificationPromise = null;
    });

    return verificationPromise;
  };
}
