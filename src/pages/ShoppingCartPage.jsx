import { Link } from "react-router-dom";
import { Minus, Plus, ShoppingCart, Trash2 } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import {
  removeProductFromCart,
  setCartProductChecked,
  setCartProductCount,
} from "../store/shoppingCart.js";
import { getProductPath } from "../utils/category.js";
import { useLanguage } from "../i18n/LanguageContext.jsx";

function formatPrice(price, language) {
  return new Intl.NumberFormat(language === "tr" ? "tr-TR" : "en-US", {
    style: "currency",
    currency: "TRY",
  }).format(Number(price) || 0);
}

function getProductImage(product) {
  return (
    product.images
      ?.slice()
      .sort((first, second) => first.index - second.index)[0]?.url ||
    product.image
  );
}

export function ShoppingCartPage() {
  const dispatch = useDispatch();
  const { language, t } = useLanguage();
  const cart = useSelector((state) => state.shoppingCart.cart);
  const categories = useSelector((state) => state.products.categories);
  const productsTotal = cart.reduce(
    (total, item) =>
      item.checked ? total + Number(item.product.price || 0) * item.count : total,
    0,
  );
  const shippingTotal = 0;
  const discountTotal = 0;
  const grandTotal = productsTotal + shippingTotal - discountTotal;

  return (
    <main className="flex w-full flex-1 flex-col">
      <section className="flex w-full bg-slate-50">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-5 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-10 lg:px-10">
          <h1 className="text-2xl font-bold text-slate-800">{t("Shopping Cart")}</h1>
          <nav aria-label="Breadcrumb" className="flex items-center gap-3 text-sm font-bold">
            <Link className="text-slate-800 hover:text-sky-500" to="/">
              {t("Home")}
            </Link>
            <span aria-hidden="true" className="text-slate-300">/</span>
            <span aria-current="page" className="text-slate-400">{t("Shopping Cart")}</span>
          </nav>
        </div>
      </section>

      <section className="w-full flex-1">
        <div className="mx-auto flex w-full max-w-[1400px] flex-col items-start gap-6 px-5 py-8 sm:px-8 sm:py-12 lg:flex-row lg:px-10">
          <div className="w-full min-w-0 flex-1">
          {cart.length === 0 ? (
            <div className="flex min-h-72 flex-col items-center justify-center gap-4 text-center">
              <ShoppingCart aria-hidden="true" className="text-slate-300" size={44} />
              <h2 className="text-xl font-bold text-slate-800">{t("Your cart is empty")}</h2>
              <p className="text-sm text-slate-500">
                {t("Add products to your cart and they will appear here.")}
              </p>
              <Link
                className="mt-2 flex min-h-11 items-center rounded-md bg-sky-500 px-6 text-sm font-bold text-white transition hover:bg-sky-400"
                to="/shop"
              >
                {t("Browse products")}
              </Link>
            </div>
          ) : (
            <div className="overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[700px] border-collapse text-left">
                  <thead className="bg-slate-50 text-xs font-bold uppercase tracking-wide text-slate-500">
                    <tr>
                      <th className="w-14 px-5 py-4">
                        <span className="sr-only">Select product</span>
                      </th>
                      <th className="px-4 py-4">{t("Product")}</th>
                      <th className="px-4 py-4">{t("Price")}</th>
                      <th className="px-4 py-4">{t("Quantity")}</th>
                      <th className="px-4 py-4 text-right">{t("Subtotal")}</th>
                      <th className="w-14 px-5 py-4">
                        <span className="sr-only">Remove product</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {cart.map(({ count, checked, product }) => {
                      const image = getProductImage(product);
                      const lineTotal = Number(product.price || 0) * count;

                      return (
                        <tr
                          className={`transition ${checked ? "bg-white" : "bg-slate-50/70"}`}
                          key={product.id}
                        >
                          <td className="px-5 py-5">
                            <input
                              aria-label={`Select ${product.name} for order`}
                              checked={checked}
                              className="h-4 w-4 accent-sky-500"
                              onChange={(event) =>
                                dispatch(
                                  setCartProductChecked(
                                    product.id,
                                    event.target.checked,
                                  ),
                                )
                              }
                              type="checkbox"
                            />
                          </td>
                          <td className="px-4 py-5">
                            <div className="flex min-w-64 items-center gap-4">
                              <Link
                                aria-label={`View ${product.name}`}
                                className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-slate-100 bg-slate-50"
                                to={getProductPath(product, categories)}
                              >
                                {image && (
                                  <img
                                    alt=""
                                    className="h-full w-full object-cover"
                                    src={image}
                                  />
                                )}
                              </Link>
                              <div className="flex min-w-0 flex-col gap-1">
                                <Link
                                  className="line-clamp-2 font-semibold text-slate-800 hover:text-sky-500"
                                  to={getProductPath(product, categories)}
                                >
                                  {product.name}
                                </Link>
                                {product.description && (
                                  <p className="line-clamp-2 max-w-sm text-xs leading-5 text-slate-500">
                                    {product.description}
                                  </p>
                                )}
                              </div>
                            </div>
                          </td>
                          <td className="whitespace-nowrap px-4 py-5 text-sm font-medium text-slate-600">
                            {formatPrice(product.price, language)}
                          </td>
                          <td className="px-4 py-5">
                            <div className="flex w-fit items-center gap-3 rounded-md border border-slate-200 p-1">
                              <button
                                aria-label={`Decrease ${product.name} quantity`}
                                className="flex h-8 w-8 items-center justify-center rounded text-slate-600 transition hover:bg-slate-100"
                                onClick={() =>
                                  dispatch(
                                    setCartProductCount(product.id, count - 1),
                                  )
                                }
                                type="button"
                              >
                                <Minus aria-hidden="true" size={15} />
                              </button>
                              <span className="min-w-5 text-center text-sm font-bold text-slate-800">
                                {count}
                              </span>
                              <button
                                aria-label={`Increase ${product.name} quantity`}
                                className="flex h-8 w-8 items-center justify-center rounded text-slate-600 transition hover:bg-slate-100"
                                onClick={() =>
                                  dispatch(
                                    setCartProductCount(product.id, count + 1),
                                  )
                                }
                                type="button"
                              >
                                <Plus aria-hidden="true" size={15} />
                              </button>
                            </div>
                          </td>
                          <td className="whitespace-nowrap px-4 py-5 text-right text-sm font-bold text-slate-800">
                            {formatPrice(lineTotal, language)}
                          </td>
                          <td className="px-5 py-5 text-right">
                            <button
                              aria-label={`Remove ${product.name} from cart`}
                              className="text-slate-400 transition hover:text-rose-500"
                              onClick={() =>
                                dispatch(removeProductFromCart(product.id))
                              }
                              type="button"
                            >
                              <Trash2 aria-hidden="true" size={18} />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                  <tfoot className="border-t-2 border-slate-200 bg-slate-50">
                    <tr>
                      <td className="px-5 py-5" colSpan={3}>
                        <span className="text-sm text-slate-500">
                          {cart.filter((item) => item.checked).length} of {cart.length} products selected
                        </span>
                      </td>
                      <th className="px-4 py-5 text-sm font-bold text-slate-700">
                        {t("Products total")}
                      </th>
                      <td className="whitespace-nowrap px-4 py-5 text-right text-lg font-bold text-sky-600">
                        {formatPrice(productsTotal, language)}
                      </td>
                      <td />
                    </tr>
                  </tfoot>
                </table>
              </div>
              <div className="flex flex-col gap-4 border-t border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                <Link
                  className="text-sm font-bold text-slate-600 transition hover:text-sky-500"
                  to="/shop"
                >
                  {t("Continue shopping")}
                </Link>
                <p className="text-xs text-slate-400">
                  {t("Order summary and checkout will be available in the next step.")}
                </p>
              </div>
            </div>
          )}
          </div>

          <aside
            aria-labelledby="order-summary-title"
            className="w-full shrink-0 rounded-xl border border-slate-200 bg-white p-5 shadow-sm lg:sticky lg:top-6 lg:w-80"
          >
            <h2
              className="mb-5 text-xl font-bold text-slate-800"
              id="order-summary-title"
            >
              {t("Order Summary")}
            </h2>
            <dl className="flex flex-col gap-4 text-sm">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-slate-500">{t("Products total")}</dt>
                <dd className="whitespace-nowrap font-semibold text-slate-800">
                  {formatPrice(productsTotal, language)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-slate-500">{t("Shipping")}</dt>
                <dd className="whitespace-nowrap font-semibold text-slate-800">
                  {formatPrice(shippingTotal, language)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-slate-500">{t("Discount")}</dt>
                <dd className="whitespace-nowrap font-semibold text-emerald-600">
                  -{formatPrice(discountTotal, language)}
                </dd>
              </div>
              <div className="mt-1 flex items-center justify-between gap-4 border-t border-slate-200 pt-4">
                <dt className="font-bold text-slate-800">{t("Grand total")}</dt>
                <dd className="whitespace-nowrap text-lg font-bold text-sky-600">
                  {formatPrice(grandTotal, language)}
                </dd>
              </div>
            </dl>
            <Link
              className={`mt-6 flex min-h-12 w-full items-center justify-center rounded-md px-5 text-sm font-bold text-white transition ${
                cart.length === 0 || productsTotal === 0
                  ? "cursor-not-allowed bg-sky-300"
                  : "bg-sky-500 hover:bg-sky-400"
              }`}
              aria-disabled={cart.length === 0 || productsTotal === 0}
              onClick={(event) => {
                if (cart.length === 0 || productsTotal === 0) {
                  event.preventDefault();
                }
              }}
              to="/checkout"
            >
              {t("Create Order")}
            </Link>
          </aside>
        </div>
      </section>
    </main>
  );
}
