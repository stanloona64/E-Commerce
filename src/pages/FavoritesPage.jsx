import { Heart } from "lucide-react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { ProductCard } from "../components/ProductCard.jsx";
import { useLanguage } from "../i18n/LanguageContext.jsx";

export function FavoritesPage() {
  const { t } = useLanguage();
  const favorites = useSelector((state) => state.client.favorites);

  return (
    <main className="flex w-full flex-1 flex-col">
      <section className="flex w-full bg-slate-50">
        <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between px-5 py-8 sm:px-8 lg:px-10">
          <h1 className="text-2xl font-bold text-slate-800">{t("Favorites")}</h1>
          <Link className="text-sm font-bold text-sky-500 hover:text-slate-800" to="/">
            {t("Home")}
          </Link>
        </div>
      </section>

      {favorites.length ? (
        <section className="mx-auto flex w-full max-w-[1200px] flex-1 flex-wrap content-start gap-x-4 gap-y-10 px-5 py-10 sm:gap-x-6 sm:px-8 lg:px-10">
          {favorites.map((product) => (
            <div
              className="w-[calc(50%-0.5rem)] sm:w-[calc(33.333%-1rem)] lg:w-[calc(25%-1.125rem)]"
              key={`${product.source || "catalog"}:${product.id}`}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </section>
      ) : (
        <section className="flex flex-1 flex-col items-center justify-center gap-4 px-6 py-20 text-center">
          <Heart aria-hidden="true" className="text-slate-300" size={44} />
          <h2 className="text-xl font-bold text-slate-800">{t("No favorites yet")}</h2>
          <p className="max-w-md text-sm leading-6 text-slate-500">
            {t("Save products you love and they will appear here.")}
          </p>
          <Link
            className="mt-2 rounded-md bg-sky-500 px-5 py-3 text-sm font-bold text-white transition hover:bg-sky-400"
            to="/shop"
          >
            {t("Browse products")}
          </Link>
        </section>
      )}
    </main>
  );
}
