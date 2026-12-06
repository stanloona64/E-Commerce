import { Heart } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useHistory, useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import { getProductPath } from "../utils/category.js";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { toggleUserFavorite } from "../store/favorites.js";

export function ProductCard({ product }) {
  const dispatch = useDispatch();
  const history = useHistory();
  const location = useLocation();
  const { language, t } = useLanguage();
  const categories = useSelector((state) => state.products.categories);
  const user = useSelector((state) => state.client.user);
  const favorites = useSelector((state) => state.client.favorites);
  const isAuthenticated =
    Boolean(user?.id || user?.email) ||
    (typeof window !== "undefined" && Boolean(window.localStorage.getItem("token")));
  const isFavorite = favorites.some(
    (favorite) =>
      `${favorite.source || "catalog"}:${favorite.id}` ===
      `${product.source || "catalog"}:${product.id}`,
  );
  const image =
    product.images?.slice().sort((first, second) => first.index - second.index)[0]
      ?.url || product.image;
  const categoryName = categories.find(
    (category) => String(category.id) === String(product.category_id),
  )?.name;
  const price =
    typeof product.price === "number"
      ? new Intl.NumberFormat(language === "tr" ? "tr-TR" : "en-US", {
          style: "currency",
          currency: "TRY",
        }).format(product.price)
      : product.price;

  async function handleFavoriteClick(event) {
    event.preventDefault();
    event.stopPropagation();
    if (!isAuthenticated) {
      history.push("/login", { from: location.pathname });
      return;
    }
    try {
      const added = await dispatch(toggleUserFavorite(user, product));
      toast.success(t(added ? "Added to favorites." : "Removed from favorites."));
    } catch (error) {
      toast.error(error.message || t("Unable to update favorites."));
    }
  }

  return (
    <article className="group relative flex min-w-0 flex-col items-center gap-3 text-center transition duration-200 hover:-translate-y-1 hover:shadow-md">
      <button
        aria-label={t(isFavorite ? "Remove from favorites" : "Add to favorites")}
        aria-pressed={isFavorite}
        className={`absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow transition hover:text-rose-500 ${isFavorite ? "text-rose-500" : "text-slate-500"}`}
        onClick={handleFavoriteClick}
        type="button"
      >
        <Heart aria-hidden="true" className={isFavorite ? "fill-current" : ""} size={19} />
      </button>
      <Link
        aria-label={`View ${product.name} details`}
        className="flex w-full flex-col items-center gap-3"
        to={getProductPath(product, categories)}
      >
        <div className="flex aspect-square w-full items-center justify-center overflow-hidden bg-slate-50">
          <img
            alt={product.name}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            loading="lazy"
            src={image}
          />
        </div>
        <div className="flex flex-col items-center gap-2">
          <h3 className="text-sm font-bold text-slate-800">{product.name}</h3>
          <p className="text-sm text-slate-500">
            {t(categoryName || product.department || "English Department")}
          </p>
          <p className="flex items-center gap-2 text-sm font-bold">
            {product.oldPrice && (
              <span className="text-slate-400 line-through">{product.oldPrice}</span>
            )}
            <span className="text-emerald-600">{price}</span>
          </p>
        </div>
      </Link>
    </article>
  );
}
