import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { Footer } from "./layout/Footer.jsx";
import { Header } from "./layout/Header.jsx";
import { PageContent } from "./layout/PageContent.jsx";
import { verifySession } from "./store/auth.js";
import { fetchCategoriesIfNeeded } from "./store/thunks.js";
import { loadUserFavorites } from "./store/favorites.js";
import { setFavorites } from "./store/client.js";

export default function App() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.client.user);

  useEffect(() => {
    dispatch(verifySession()).catch((error) => {
      toast.error(
        error.response?.data?.message || "Unable to verify your saved session.",
      );
    });
    dispatch(fetchCategoriesIfNeeded()).catch((error) => {
      toast.error(
        error.response?.data?.message || "Unable to load categories.",
      );
    });
  }, [dispatch]);

  useEffect(() => {
    if (!user?.id && !user?.email) {
      dispatch(setFavorites([]));
      return;
    }
    try {
      dispatch(loadUserFavorites(user));
    } catch (error) {
      toast.error(error.message || "Unable to load your favorites.");
    }
  }, [dispatch, user?.id, user?.email]);

  return (
    <div className="flex min-h-screen flex-col bg-white font-sans text-slate-800">
      <Header />
      <PageContent />
      <Footer />
    </div>
  );
}
