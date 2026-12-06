import { useEffect } from "react";
import { Check, ChevronLeft, ChevronRight, Heart, LoaderCircle, Share2, ShoppingCart, Star } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useHistory, useLocation, useParams } from "react-router-dom";
import { ProductCard } from "../components/ProductCard.jsx";
import { demoMensTrousers } from "../data/demoMensTrousers.js";
import { addProductToCart } from "../store/shoppingCart.js";
import { fetchProductById } from "../store/thunks.js";
import { getCategoryPath } from "../utils/category.js";
import { toast } from "react-toastify";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { toggleUserFavorite } from "../store/favorites.js";

function formatPrice(price, language) {
  return new Intl.NumberFormat(language === "tr" ? "tr-TR" : "en-US", {
    style: "currency",
    currency: "TRY",
  }).format(price);
}

export function ProductDetailPage() {
  const dispatch = useDispatch();
  const history = useHistory();
  const location = useLocation();
  const { language, t } = useLanguage();
  const {
    productId,
    categoryId,
  } = useParams();
  const demoProduct = demoMensTrousers.find(
    (item) => String(item.id) === String(productId),
  );
  const {
    selectedProduct,
    detailProductId,
    detailFetchState,
    productList,
    categories,
  } = useSelector((state) => state.products);
  const user = useSelector((state) => state.client.user);
  const favorites = useSelector((state) => state.client.favorites);

  useEffect(() => {
    if (!demoProduct) {
      dispatch(fetchProductById(productId)).catch(() => {});
    }
  }, [dispatch, demoProduct, productId]);

  const apiProduct =
    detailFetchState === "FETCHED" && detailProductId === String(productId)
      ? selectedProduct
      : null;
  const product = demoProduct || apiProduct;
  const category = categories.find(
    (item) => String(item.id) === String(product?.category_id || categoryId),
  );
  const backPath = category
    ? getCategoryPath(category)
    : product?.source === "fakestore"
      ? `/shop/${product.gender}`
      : "/shop";

  if (
    !demoProduct &&
    (detailFetchState === "FETCHING" ||
      detailFetchState === "NOT_FETCHED" ||
      detailProductId !== String(productId))
  ) {
    return (
      <main
        aria-label={t("Loading product")}
        className="flex min-h-[60vh] flex-1 items-center justify-center text-sky-500"
        role="status"
      >
        <LoaderCircle aria-hidden="true" className="animate-spin" size={40} />
        <span className="sr-only">{t("Loading product")}</span>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="flex flex-1 flex-col items-center justify-center gap-4 px-6 py-24 text-center">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-sky-500">
          {t("Product unavailable")}
        </p>
        <h1 className="text-3xl font-bold text-slate-800">
          {t("We couldn't load that product.")}
        </h1>
        <Link className="font-semibold text-sky-500 hover:text-slate-800" to={backPath}>
          {t("Browse the shop")}
        </Link>
      </main>
    );
  }

  const images = product.images
    ?.slice()
    .sort((first, second) => first.index - second.index)
    .map((image) => image.url)
    .filter(Boolean) || [];
  const productImage = images[0];
  const otherProducts = (demoProduct ? demoMensTrousers : productList)
    .filter((item) => String(item.id) !== String(product.id))
    .slice(0, 4);
  const formattedPrice =
    typeof product.price === "number"
      ? formatPrice(product.price, language)
      : product.price;
  const isAuthenticated =
    Boolean(user?.id || user?.email) ||
    (typeof window !== "undefined" && Boolean(window.localStorage.getItem("token")));
  const isFavorite = favorites.some(
    (favorite) =>
      `${favorite.source || "catalog"}:${favorite.id}` ===
      `${product.source || "catalog"}:${product.id}`,
  );

  async function handleFavoriteClick() {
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
    <main className="flex w-full flex-1 flex-col">
      <section className="flex w-full bg-slate-50">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-5 px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-8 lg:px-10">
          <Link
            className="flex items-center gap-1 text-lg font-bold text-slate-800 hover:text-sky-500"
            to={backPath}
          >
            <ChevronLeft aria-hidden="true" size={19} />
            {t("Back to shop")}
          </Link>
          <nav aria-label={t("Breadcrumb")} className="flex flex-wrap items-center gap-2 text-sm font-bold">
            <Link className="text-slate-800 hover:text-sky-500" to="/">
              {t("Home")}
            </Link>
            <ChevronRight aria-hidden="true" className="text-slate-400" size={16} />
            <Link className="text-slate-800 hover:text-sky-500" to={backPath}>
              {t(category?.name || product.department || "Shop")}
            </Link>
            <ChevronRight aria-hidden="true" className="text-slate-400" size={16} />
            <span aria-current="page" className="max-w-48 truncate text-slate-400">
              {product.name}
            </span>
          </nav>
        </div>
      </section>

      <section className="flex w-full">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-8 px-5 py-8 sm:px-8 sm:py-12 lg:flex-row lg:gap-12 lg:px-10 lg:py-16">
          <div className="flex w-full flex-col gap-4 lg:w-1/2">
            <div className="flex aspect-square w-full items-center justify-center overflow-hidden bg-slate-100 sm:aspect-[1.15]">
              {productImage && (
                <img
                  alt={product.name}
                  className="h-full w-full object-contain"
                  src={productImage}
                />
              )}
            </div>
            {images.length > 1 && (
              <div aria-label={t("Product images")} className="flex gap-3">
                {images.map((image, index) => (
                  <img
                    alt={`${product.name} view ${index + 1}`}
                    className="h-20 w-20 border border-slate-200 object-cover sm:h-24 sm:w-24"
                    key={`${product.id}-image-${index}`}
                    loading="lazy"
                    src={image}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="flex w-full flex-col items-start gap-5 lg:w-1/2 lg:py-3">
            {category && (
              <Link
                className="text-sm font-semibold text-slate-500 hover:text-sky-500"
                to={getCategoryPath(category)}
              >
                {t(category.name)}
              </Link>
            )}
            <h1 className="text-3xl font-bold leading-tight text-slate-800 sm:text-4xl">
              {product.name}
            </h1>
            <div className="flex flex-wrap items-center gap-3">
              <div
                aria-label={`${t("Rated")} ${product.rating} ${t("out of 5")}`}
                className="flex gap-1 text-amber-400"
              >
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    aria-hidden="true"
                    className={star <= Math.round(product.rating) ? "fill-current" : "text-slate-300"}
                    key={star}
                    size={18}
                  />
                ))}
              </div>
              <span className="text-sm font-bold text-slate-500">
                {product.source === "fakestore"
                  ? `${product.review_count} ${t("ratings")}`
                  : `${product.sell_count} ${t("sold")}`}
              </span>
            </div>
            <p className="text-2xl font-bold text-slate-800">
              {formattedPrice}
            </p>
            <p className="flex flex-wrap items-center gap-2 text-sm font-bold text-slate-500">
              {t("Availability")}
              <span className={`flex items-center gap-1 ${
                product.stock === null || product.stock === undefined
                  ? "text-slate-500"
                  : product.stock > 0
                    ? "text-sky-500"
                    : "text-rose-500"
              }`}>
                <Check aria-hidden="true" size={16} />
                {product.stock === null || product.stock === undefined
                  ? t("Stock information unavailable")
                  : product.stock > 0
                    ? t("{count} in stock").replace("{count}", product.stock)
                    : t("Out of stock")}
              </span>
            </p>
            <p className="max-w-xl text-sm leading-7 text-slate-500 sm:text-base">
              {product.description}
            </p>

            <div className="flex flex-wrap items-center gap-3 border-t border-slate-200 pt-5">
              <Link
                className="flex min-h-11 items-center justify-center rounded-md bg-sky-500 px-6 text-sm font-bold text-white transition hover:bg-sky-400"
                to={backPath}
              >
                {t("Continue shopping")}
              </Link>
              <button
                className="flex min-h-11 items-center justify-center gap-2 rounded-md bg-slate-800 px-6 text-sm font-bold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-50"
                disabled={
                  product.stock !== null &&
                  product.stock !== undefined &&
                  product.stock <= 0
                }
                onClick={() => {
                  dispatch(addProductToCart(product));
                  toast.success(`${product.name} ${t("added to cart.")}`);
                }}
                type="button"
              >
                <ShoppingCart aria-hidden="true" size={17} />
                {t("Add to cart")}
              </button>
              <button
                aria-label={t(isFavorite ? "Remove from favorites" : "Add to favorites")}
                aria-pressed={isFavorite}
                className={`flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 transition hover:border-sky-300 hover:text-sky-500 ${isFavorite ? "text-rose-500" : "text-slate-600"}`}
                onClick={handleFavoriteClick}
                type="button"
              >
                <Heart aria-hidden="true" className={isFavorite ? "fill-current" : ""} size={19} />
              </button>
              <button
                aria-label={t("Share product")}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition hover:border-sky-300 hover:text-sky-500"
                type="button"
              >
                <Share2 aria-hidden="true" size={19} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {!product.source && otherProducts.length > 0 && (
        <section className="flex w-full border-t border-slate-100">
          <div className="mx-auto flex w-full max-w-[1200px] flex-col px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
            <h2 className="mb-8 text-xl font-bold text-slate-800">{t("Related products")}</h2>
            <div className="flex flex-wrap gap-x-4 gap-y-10 sm:gap-x-6">
              {otherProducts.map((item) => (
                <div
                  className="w-[calc(50%-0.5rem)] sm:w-[calc(33.333%-1rem)] lg:w-[calc(25%-1.125rem)]"
                  key={item.id}
                >
                  <ProductCard product={item} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
