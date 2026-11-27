import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { Footer } from "./layout/Footer.jsx";
import { Header } from "./layout/Header.jsx";
import { PageContent } from "./layout/PageContent.jsx";
import { verifySession } from "./store/auth.js";
import { fetchCategoriesIfNeeded } from "./store/thunks.js";

export default function App() {
  const dispatch = useDispatch();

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

  return (
    <div className="flex min-h-screen flex-col bg-white font-sans text-slate-800">
      <Header />
      <PageContent />
      <Footer />
    </div>
  );
}
