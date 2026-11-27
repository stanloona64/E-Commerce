import { Redirect, Route } from "react-router-dom";
import { useSelector } from "react-redux";

export function ProtectedRoute({ children, ...routeProps }) {
  const user = useSelector((state) => state.client.user);
  const hasSavedToken =
    typeof window !== "undefined" &&
    Boolean(window.localStorage.getItem("token"));

  return (
    <Route
      {...routeProps}
      render={({ location }) =>
        user?.id || hasSavedToken
          ? children
          : (
              <Redirect
                to={{
                  pathname: "/login",
                  state: { from: location.pathname },
                }}
              />
            )
      }
    />
  );
}
