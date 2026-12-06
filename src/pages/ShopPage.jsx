import { useEffect, useState } from "react";
import { ChevronDown, LoaderCircle, Search } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { ProductCard } from "../components/ProductCard.jsx";
import { demoMensTrousers } from "../data/demoMensTrousers.js";
import {
  setCategoryId,
  setFilter,
  setOffset,
  setSort,
} from "../store/products.js";
import { fetchProducts } from "../store/thunks.js";
import { getCategoryPath, slugifyCategoryPart } from "../utils/category.js";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import {
  fetchFakeStoreProducts,
  filterFakeStoreProducts,
} from "../utils/fakeStoreProducts.js";
import {
  fetchCatalogCategoryProducts,
  getCatalogCategoryId,
  isHiddenCatalogCategoryRoute,
} from "../utils/catalogProductRules.js";

const sortOptions = [
  { value: "price:asc", label: "Price: low to high" },
  { value: "price:desc", label: "Price: high to low" },
  { value: "rating:asc", label: "Rating: low to high" },
  { value: "rating:desc", label: "Rating: high to low" },
];

function LoadingProducts() {
  const { t } = useLanguage();

  return (
    <div
      aria-label={t("Loading products")}
      className="flex min-h-64 w-full items-center justify-center text-sky-500"
      role="status"
    >
      <LoaderCircle aria-hidden="true" className="animate-spin" size={40} />
      <span className="sr-only">{t("Loading products")}</span>
    </div>
  );
}

export function ShopPage() {
  const dispatch = useDispatch();
  const { gender, categoryName, categoryId: routeCategoryId } = useParams();
  const { t } = useLanguage();
  const {
    categories,
    categoryId: storedCategoryId,
    productList,
    total,
    limit,
    offset,
    filter,
    sort,
    fetchState,
  } = useSelector((state) => state.products);
  const [sortSelection, setSortSelection] = useState(sort);
  const [fakeStoreProducts, setFakeStoreProducts] = useState([]);
  const [fakeStoreFetchState, setFakeStoreFetchState] = useState("NOT_FETCHED");
  const [mensShoesProducts, setMensShoesProducts] = useState([]);
  const [mensShoesFetchState, setMensShoesFetchState] = useState("NOT_FETCHED");
  const categoryGenderLabel = (value) =>
    t(slugifyCategoryPart(value) === "kadin" ? "Women" : "Men");

  const selectedCategory = categories.find(
    (category) =>
      String(category.id) === routeCategoryId &&
      slugifyCategoryPart(category.gender) === gender &&
      slugifyCategoryPart(category.name) === categoryName,
  );
  const genderOnly = ["kadin", "erkek"].includes(gender) && !routeCategoryId;
  const genderShop = ["kadin", "erkek"].includes(gender);
  const genderCategories = categories.filter(
    (category) => slugifyCategoryPart(category.gender) === gender,
  );
  const isDemoMensTrousers =
    routeCategoryId === "13" &&
    gender === "erkek" &&
    categoryName === "pantalon";
  const isMensShoesCategory =
    gender === "erkek" && categoryName === "ayakkabi";
  const isHiddenCategory = isHiddenCatalogCategoryRoute(gender, categoryName);
  const useFakeStoreProducts =
    !isDemoMensTrousers && !isHiddenCategory;
  const loadCatalogProducts =
    !genderOnly &&
    !isDemoMensTrousers &&
    !isMensShoesCategory &&
    !isHiddenCategory;
  const demoProducts = demoMensTrousers
    .filter((product) => {
      const query = filter.trim().toLocaleLowerCase("tr");
      return (
        !query ||
        `${product.name} ${product.description}`
          .toLocaleLowerCase("tr")
          .includes(query)
      );
    })
    .slice()
    .sort((first, second) => {
      switch (sort) {
        case "price:asc":
          return first.price - second.price;
        case "price:desc":
          return second.price - first.price;
        case "rating:asc":
          return first.rating - second.rating;
        case "rating:desc":
          return second.rating - first.rating;
        default:
          return 0;
      }
    });
  const genderProducts = useFakeStoreProducts
    ? filterFakeStoreProducts(
        fakeStoreProducts,
        routeCategoryId ? categoryName : "",
      ).filter((product) => {
        const query = filter.trim().toLocaleLowerCase("tr");
        return (
          !query ||
          `${product.name} ${product.description}`
            .toLocaleLowerCase("tr")
            .includes(query)
        );
      }).slice().sort((first, second) => {
        switch (sort) {
          case "price:asc":
            return first.price - second.price;
          case "price:desc":
            return second.price - first.price;
          case "rating:asc":
            return first.rating - second.rating;
          case "rating:desc":
            return second.rating - first.rating;
          default:
            return second.review_count - first.review_count;
        }
      })
    : [];
  const filteredMensShoesProducts = mensShoesProducts
    .filter((product) => {
      const query = filter.trim().toLocaleLowerCase("tr");
      return (
        !query ||
        `${product.name} ${product.description}`
          .toLocaleLowerCase("tr")
          .includes(query)
      );
    })
    .slice()
    .sort((first, second) => {
      switch (sort) {
        case "price:asc":
          return first.price - second.price;
        case "price:desc":
          return second.price - first.price;
        case "rating:asc":
          return first.rating - second.rating;
        case "rating:desc":
          return second.rating - first.rating;
        default:
          return second.sell_count - first.sell_count;
      }
    });
  const visibleTotal = isDemoMensTrousers
    ? demoProducts.length
    : isMensShoesCategory
      ? filteredMensShoesProducts.length
    : genderProducts.length +
      (loadCatalogProducts && fetchState !== "FAILED" ? total : 0);
  const visibleProducts = isDemoMensTrousers
    ? demoProducts.slice(offset, offset + limit)
    : isMensShoesCategory
      ? filteredMensShoesProducts.slice(offset, offset + limit)
    : [
        ...(loadCatalogProducts ? productList : []),
        ...(offset === 0 ? genderProducts : []),
      ];
  const visibleFetchState = isDemoMensTrousers
    ? "FETCHED"
    : isHiddenCategory
      ? "FETCHED"
    : isMensShoesCategory
      ? mensShoesFetchState
    : loadCatalogProducts
      ? fetchState === "FETCHING" ||
        fakeStoreFetchState === "FETCHING" ||
        fakeStoreFetchState === "NOT_FETCHED"
        ? "FETCHING"
        : fetchState === "FAILED" && fakeStoreFetchState === "FAILED"
          ? "FAILED"
          : "FETCHED"
      : fakeStoreFetchState;

  useEffect(() => {
    if (!useFakeStoreProducts) return undefined;

    let active = true;
    setFakeStoreFetchState("FETCHING");
    const productRequests = genderShop
      ? [fetchFakeStoreProducts(gender)]
      : [fetchFakeStoreProducts("erkek"), fetchFakeStoreProducts("kadin")];
    Promise.all(productRequests)
      .then((productGroups) => {
        if (!active) return;
        setFakeStoreProducts(productGroups.flat());
        setFakeStoreFetchState("FETCHED");
      })
      .catch((error) => {
        console.error("Could not load gender-specific Fake Store products.", error);
        if (active) setFakeStoreFetchState("FAILED");
      });

    return () => {
      active = false;
    };
  }, [gender, genderShop, useFakeStoreProducts]);

  useEffect(() => {
    if (!isMensShoesCategory || categories.length === 0) return undefined;
    const mensShoesCategoryId = getCatalogCategoryId(
      categories,
      "erkek",
      "ayakkabi",
    );
    const womensShoesCategoryId = getCatalogCategoryId(
      categories,
      "kadin",
      "ayakkabi",
    );
    if (!mensShoesCategoryId || !womensShoesCategoryId) {
      setMensShoesFetchState("FAILED");
      console.error("Could not resolve men's and women's shoe categories.");
      return undefined;
    }

    let active = true;
    setMensShoesFetchState("FETCHING");
    Promise.all([
      fetchCatalogCategoryProducts(mensShoesCategoryId, categories),
      fetchCatalogCategoryProducts(womensShoesCategoryId, categories),
    ])
      .then(([mensProducts, womensProducts]) => {
        if (!active) return;
        const relocatedProducts = womensProducts.filter(
          (product) => String(product.category_id) === String(mensShoesCategoryId),
        );
        setMensShoesProducts([...mensProducts, ...relocatedProducts]);
        setMensShoesFetchState("FETCHED");
      })
      .catch((error) => {
        console.error("Could not load combined men's shoes.", error);
        if (active) setMensShoesFetchState("FAILED");
      });

    return () => {
      active = false;
    };
  }, [categories, isMensShoesCategory]);

  useEffect(() => {
    dispatch(setSort(sortSelection));
  }, [dispatch, sortSelection]);

  useEffect(() => {
    dispatch(setFilter(filter));
  }, [dispatch, filter]);

  useEffect(() => {
    dispatch(setCategoryId(routeCategoryId));
  }, [dispatch, routeCategoryId]);

  useEffect(() => {
    dispatch(setOffset(0));
  }, [dispatch, gender]);

  useEffect(() => {
    if (!loadCatalogProducts) return undefined;
    if (isDemoMensTrousers) return undefined;
    const timeout = window.setTimeout(() => {
      dispatch(
        fetchProducts({
          category: routeCategoryId,
          filter,
          sort,
          limit,
          offset: (routeCategoryId || "") !== storedCategoryId ? 0 : offset,
        }),
      ).catch(() => {});
    }, filter ? 300 : 0);

    return () => window.clearTimeout(timeout);
  }, [
    dispatch,
    loadCatalogProducts,
    isDemoMensTrousers,
    routeCategoryId,
    storedCategoryId,
    filter,
    sort,
    limit,
    offset,
  ]);

  const currentPage = Math.floor(offset / limit) + 1;
  const pageCount = Math.max(1, Math.ceil(visibleTotal / limit));
  const pageStart =
    visibleTotal === 0
      ? 0
      : offset +
        1 +
        (loadCatalogProducts && offset > 0 ? genderProducts.length : 0);
  const pageEnd = Math.min(
    pageStart + visibleProducts.length - 1,
    visibleTotal,
  );

  function applyFilters() {
    dispatch(setSort(sortSelection));
  }

  function goToPage(page) {
    dispatch(setOffset((page - 1) * limit));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <main className="flex w-full flex-1 flex-col">
      <section className="flex w-full bg-slate-50">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-5 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-10 lg:px-10">
          <h1 className="text-2xl font-bold text-slate-800">
            {genderOnly
              ? categoryGenderLabel(gender)
              : selectedCategory
                ? `${categoryGenderLabel(selectedCategory.gender)} ${t(selectedCategory.name)}`
                : t("Shop")}
          </h1>
          <nav aria-label={t("Breadcrumb")} className="flex items-center gap-3 text-sm font-bold">
            <Link className="text-slate-800 hover:text-sky-500" to="/">
              {t("Home")}
            </Link>
            <span aria-hidden="true" className="text-slate-300">/</span>
            <span aria-current="page" className="text-slate-400">
              {selectedCategory ? t(selectedCategory.name) : genderOnly ? categoryGenderLabel(gender) : t("Shop")}
            </span>
          </nav>
        </div>
      </section>

      {categories.length > 0 && (
        <section
          aria-label={t("Shop categories")}
          className="flex w-full bg-slate-50 pb-8 sm:pb-10"
        >
          <div className="mx-auto flex w-full max-w-[1200px] flex-wrap gap-3 px-5 sm:px-8 lg:px-10">
            {(genderShop ? genderCategories : categories).map((category) => (
              <Link
                aria-current={String(category.id) === routeCategoryId ? "page" : undefined}
                className={`flex min-h-11 items-center rounded-full border px-4 text-sm font-semibold transition ${
                  String(category.id) === routeCategoryId
                    ? "border-sky-500 bg-sky-500 text-white"
                    : "border-slate-200 bg-white text-slate-600 hover:border-sky-300 hover:text-sky-500"
                }`}
                key={category.id}
                to={getCategoryPath(category)}
              >
                {categoryGenderLabel(category.gender)} {t(category.name)}
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="flex w-full">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col px-5 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
          {genderOnly && (
            genderCategories.length === 0 ? (
              <p className="py-20 text-center text-sm text-slate-500">
                {t("No categories available.")}
              </p>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {genderCategories.map((category) => (
                  <Link
                    className="group relative flex min-h-64 flex-col justify-end overflow-hidden rounded-lg bg-slate-200 p-6 transition sm:min-h-72"
                    key={category.id}
                    to={getCategoryPath(category)}
                  >
                    <img
                      alt={`${categoryGenderLabel(category.gender)} ${t(category.name)}`}
                      className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      loading="lazy"
                      src={category.image}
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/10 to-transparent"
                    />
                    <span className="relative text-xs font-semibold uppercase tracking-wide text-white/80">
                      {categoryGenderLabel(category.gender)}
                    </span>
                    <span className="relative mt-2 text-xl font-bold text-white">
                      {t(category.name)}
                    </span>
                    <span className="relative mt-4 text-sm font-semibold text-white">
                      {t("Browse category")}
                    </span>
                  </Link>
                ))}
              </div>
            )
          )}
          <div className="flex flex-col gap-5 border-b border-slate-100 pb-6 sm:flex-row sm:items-center sm:justify-between">
            <p aria-live="polite" className="text-sm font-bold text-slate-500">
              {visibleTotal > 0
                ? t("Showing {start}-{end} of {total} products")
                    .replace("{start}", pageStart)
                    .replace("{end}", pageEnd)
                    .replace("{total}", visibleTotal)
                : t("{total} products").replace("{total}", visibleTotal)}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <label className="flex h-10 min-w-48 flex-1 items-center gap-2 rounded-md border border-slate-200 px-3 text-sm text-slate-600 sm:flex-none">
                <Search aria-hidden="true" className="shrink-0" size={16} />
                <span className="sr-only">{t("Filter products")}</span>
                <input
                  className="w-full bg-transparent outline-none placeholder:text-slate-400"
                  onChange={(event) => dispatch(setFilter(event.target.value))}
                  placeholder={t("Filter products")}
                  type="search"
                  value={filter}
                />
              </label>
              <label className="flex h-10 items-center gap-2 rounded-md border border-slate-200 px-3 text-sm text-slate-600">
                <span className="sr-only">{t("Sort products")}</span>
                <select
                  className="h-full appearance-none bg-transparent outline-none"
                  onChange={(event) => setSortSelection(event.target.value)}
                  value={sortSelection}
                >
                  <option value="">{t("Featured")}</option>
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {t(option.label)}
                    </option>
                  ))}
                </select>
                <ChevronDown aria-hidden="true" size={16} />
              </label>
              <button
                className="flex h-10 items-center rounded-md bg-sky-500 px-4 text-sm font-bold text-white transition hover:bg-sky-400"
                onClick={applyFilters}
                type="button"
              >
                {t("Filter")}
              </button>
            </div>
          </div>

          {isDemoMensTrousers && (
            <p className="mt-6 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-900">
              {t("This category shows local demo examples because the catalog API has no men's trousers. They are not real catalog products or stock information.")}
            </p>
          )}

          {visibleFetchState === "FETCHING" || visibleFetchState === "NOT_FETCHED" ? (
            <LoadingProducts />
          ) : visibleFetchState === "FAILED" ? (
            <div className="flex min-h-64 flex-col items-center justify-center gap-4 text-center">
              <p className="text-sm font-semibold text-rose-600">
                {t("Products could not be loaded.")}
              </p>
              <button
                className="rounded-md bg-sky-500 px-4 py-2 text-sm font-bold text-white"
                onClick={() => {
                  if (isMensShoesCategory) {
                    const mensShoesCategoryId = getCatalogCategoryId(
                      categories,
                      "erkek",
                      "ayakkabi",
                    );
                    const womensShoesCategoryId = getCatalogCategoryId(
                      categories,
                      "kadin",
                      "ayakkabi",
                    );
                    setMensShoesFetchState("FETCHING");
                    Promise.all([
                      fetchCatalogCategoryProducts(mensShoesCategoryId, categories),
                      fetchCatalogCategoryProducts(womensShoesCategoryId, categories),
                    ])
                      .then(([mensProducts, womensProducts]) => {
                        const relocatedProducts = womensProducts.filter(
                          (product) =>
                            String(product.category_id) ===
                            String(mensShoesCategoryId),
                        );
                        setMensShoesProducts([...mensProducts, ...relocatedProducts]);
                        setMensShoesFetchState("FETCHED");
                      })
                      .catch((error) => {
                        console.error("Could not reload combined men's shoes.", error);
                        setMensShoesFetchState("FAILED");
                      });
                  }
                  if (useFakeStoreProducts) {
                    setFakeStoreFetchState("FETCHING");
                    const productRequests = genderShop
                      ? [fetchFakeStoreProducts(gender)]
                      : [fetchFakeStoreProducts("erkek"), fetchFakeStoreProducts("kadin")];
                    Promise.all(productRequests)
                      .then((productGroups) => {
                        setFakeStoreProducts(productGroups.flat());
                        setFakeStoreFetchState("FETCHED");
                      })
                      .catch((error) => {
                        console.error("Could not reload Fake Store products.", error);
                        setFakeStoreFetchState("FAILED");
                      });
                  }
                  if (loadCatalogProducts) {
                    dispatch(
                      fetchProducts({
                        category: routeCategoryId,
                        filter,
                        sort,
                        limit,
                        offset,
                      }),
                    ).catch((error) =>
                      console.error("Could not reload catalog products.", error),
                    );
                  }
                }}
                type="button"
              >
                {t("Retry")}
              </button>
            </div>
          ) : visibleProducts.length === 0 ? (
            <p className="py-20 text-center text-sm text-slate-500">
              {genderShop && routeCategoryId
                ? t("Fake Store API has no matching products in this category.")
                : t("No products match these filters.")}
            </p>
          ) : (
            <div className="flex flex-wrap gap-x-4 gap-y-10 py-8 sm:gap-x-6 sm:py-10">
              {visibleProducts.map((product) => (
                <div
                  className="w-[calc(50%-0.5rem)] sm:w-[calc(33.333%-1rem)] lg:w-[calc(25%-1.125rem)]"
                  key={product.id}
                >
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          )}

          {pageCount > 1 && visibleFetchState === "FETCHED" && (
            <nav aria-label={t("Product pages")} className="flex items-center justify-center gap-3 pt-2">
              <button
                className="rounded-md border border-slate-200 px-4 py-2 text-sm font-bold text-slate-600 disabled:opacity-40"
                disabled={currentPage === 1}
                onClick={() => goToPage(currentPage - 1)}
                type="button"
              >
                {t("Previous")}
              </button>
              <span aria-current="page" className="text-sm font-bold text-slate-600">
                {t("Page {current} of {count}")
                  .replace("{current}", currentPage)
                  .replace("{count}", pageCount)}
              </span>
              <button
                className="rounded-md border border-slate-200 px-4 py-2 text-sm font-bold text-slate-600 disabled:opacity-40"
                disabled={currentPage >= pageCount}
                onClick={() => goToPage(currentPage + 1)}
                type="button"
              >
                {t("Next")}
              </button>
            </nav>
          )}
        </div>
      </section>
    </main>
  );
}
