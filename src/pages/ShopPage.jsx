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
import { getCategoryGenderLabel, getCategoryPath, slugifyCategoryPart } from "../utils/category.js";

const sortOptions = [
  { value: "price:asc", label: "Price: low to high" },
  { value: "price:desc", label: "Price: high to low" },
  { value: "rating:asc", label: "Rating: low to high" },
  { value: "rating:desc", label: "Rating: high to low" },
];

function LoadingProducts() {
  return (
    <div
      aria-label="Loading products"
      className="flex min-h-64 w-full items-center justify-center text-sky-500"
      role="status"
    >
      <LoaderCircle aria-hidden="true" className="animate-spin" size={40} />
      <span className="sr-only">Loading products</span>
    </div>
  );
}

export function ShopPage() {
  const dispatch = useDispatch();
  const { gender, categoryName, categoryId: routeCategoryId } = useParams();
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

  const selectedCategory = categories.find(
    (category) =>
      String(category.id) === routeCategoryId &&
      slugifyCategoryPart(category.gender) === gender &&
      slugifyCategoryPart(category.name) === categoryName,
  );
  const isDemoMensTrousers =
    routeCategoryId === "13" &&
    gender === "erkek" &&
    categoryName === "pantalon";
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
  const visibleTotal = isDemoMensTrousers ? demoProducts.length : total;
  const visibleProducts = isDemoMensTrousers
    ? demoProducts.slice(offset, offset + limit)
    : productList;
  const visibleFetchState = isDemoMensTrousers ? "FETCHED" : fetchState;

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
  const pageStart = visibleTotal === 0 ? 0 : offset + 1;
  const pageEnd = Math.min(offset + visibleProducts.length, visibleTotal);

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
            {selectedCategory
              ? `${getCategoryGenderLabel(selectedCategory.gender)} ${selectedCategory.name}`
              : "Shop"}
          </h1>
          <nav aria-label="Breadcrumb" className="flex items-center gap-3 text-sm font-bold">
            <Link className="text-slate-800 hover:text-sky-500" to="/">
              Home
            </Link>
            <span aria-hidden="true" className="text-slate-300">/</span>
            <span aria-current="page" className="text-slate-400">
              {selectedCategory?.name || "Shop"}
            </span>
          </nav>
        </div>
      </section>

      {categories.length > 0 && (
        <section
          aria-label="Shop categories"
          className="flex w-full bg-slate-50 pb-8 sm:pb-10"
        >
          <div className="mx-auto flex w-full max-w-[1200px] flex-wrap gap-3 px-5 sm:px-8 lg:px-10">
            {categories.map((category) => (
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
                {getCategoryGenderLabel(category.gender)} {category.name}
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="flex w-full">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col px-5 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
          <div className="flex flex-col gap-5 border-b border-slate-100 pb-6 sm:flex-row sm:items-center sm:justify-between">
            <p aria-live="polite" className="text-sm font-bold text-slate-500">
              {visibleTotal > 0 ? `Showing ${pageStart}-${pageEnd} of ${visibleTotal} products` : `${visibleTotal} products`}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <label className="flex h-10 min-w-48 flex-1 items-center gap-2 rounded-md border border-slate-200 px-3 text-sm text-slate-600 sm:flex-none">
                <Search aria-hidden="true" className="shrink-0" size={16} />
                <span className="sr-only">Filter products</span>
                <input
                  className="w-full bg-transparent outline-none placeholder:text-slate-400"
                  onChange={(event) => dispatch(setFilter(event.target.value))}
                  placeholder="Filter products"
                  type="search"
                  value={filter}
                />
              </label>
              <label className="flex h-10 items-center gap-2 rounded-md border border-slate-200 px-3 text-sm text-slate-600">
                <span className="sr-only">Sort products</span>
                <select
                  className="h-full appearance-none bg-transparent outline-none"
                  onChange={(event) => setSortSelection(event.target.value)}
                  value={sortSelection}
                >
                  <option value="">Featured</option>
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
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
                Filter
              </button>
            </div>
          </div>

          {isDemoMensTrousers && (
            <p className="mt-6 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-900">
              Bu kategorideki ürünler, katalog API’sinde erkek pantalon ürünü bulunmadığı için gösterilen yerel demo örnekleridir; gerçek katalog ürünü veya stok bilgisi değildir.
            </p>
          )}

          {visibleFetchState === "FETCHING" || visibleFetchState === "NOT_FETCHED" ? (
            <LoadingProducts />
          ) : visibleFetchState === "FAILED" ? (
            <div className="flex min-h-64 flex-col items-center justify-center gap-4 text-center">
              <p className="text-sm font-semibold text-rose-600">
                Products could not be loaded.
              </p>
              <button
                className="rounded-md bg-sky-500 px-4 py-2 text-sm font-bold text-white"
                onClick={() =>
                  dispatch(
                    fetchProducts({
                      category: routeCategoryId,
                      filter,
                      sort,
                      limit,
                      offset,
                    }),
                  ).catch(() => {})
                }
                type="button"
              >
                Retry
              </button>
            </div>
          ) : visibleProducts.length === 0 ? (
            <p className="py-20 text-center text-sm text-slate-500">
              No products match these filters.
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
            <nav aria-label="Product pages" className="flex items-center justify-center gap-3 pt-2">
              <button
                className="rounded-md border border-slate-200 px-4 py-2 text-sm font-bold text-slate-600 disabled:opacity-40"
                disabled={currentPage === 1}
                onClick={() => goToPage(currentPage - 1)}
                type="button"
              >
                Previous
              </button>
              <span aria-current="page" className="text-sm font-bold text-slate-600">
                Page {currentPage} of {pageCount}
              </span>
              <button
                className="rounded-md border border-slate-200 px-4 py-2 text-sm font-bold text-slate-600 disabled:opacity-40"
                disabled={currentPage >= pageCount}
                onClick={() => goToPage(currentPage + 1)}
                type="button"
              >
                Next
              </button>
            </nav>
          )}
        </div>
      </section>
    </main>
  );
}
