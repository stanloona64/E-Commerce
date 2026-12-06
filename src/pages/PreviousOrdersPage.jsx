import { Fragment, useEffect, useState } from "react";
import { ChevronDown, ChevronUp, LoaderCircle, PackageSearch } from "lucide-react";
import { useDispatch } from "react-redux";
import { Link, useHistory } from "react-router-dom";
import { fetchPreviousOrders } from "../store/thunks.js";
import { useLanguage } from "../i18n/LanguageContext.jsx";

function formatPrice(price, language) {
  return new Intl.NumberFormat(language === "tr" ? "tr-TR" : "en-US", {
    style: "currency",
    currency: "TRY",
  }).format(Number(price) || 0);
}

function formatDate(value, language) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : new Intl.DateTimeFormat(language === "tr" ? "tr-TR" : "en-US", {
        dateStyle: "medium",
        timeStyle: "short",
      }).format(date);
}

function statusLabel(status, t) {
  return status === "PENDING_PAYMENT" ? t("Payment pending") : status;
}

export function PreviousOrdersPage() {
  const dispatch = useDispatch();
  const history = useHistory();
  const { language, t } = useLanguage();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [expandedOrders, setExpandedOrders] = useState(() => new Set());

  useEffect(() => {
    let active = true;
    dispatch(fetchPreviousOrders())
      .then((data) => {
        if (active) setOrders(data);
      })
      .catch((requestError) => {
        if (!active) return;
        if (
          requestError.response?.status === 401 ||
          requestError.response?.status === 403
        ) {
          history.replace("/login", { from: "/orders" });
          return;
        }
        setError(
          requestError.response?.data?.message ||
            requestError.message ||
            "Could not load your order history.",
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [dispatch, history]);

  function toggleOrder(orderId) {
    setExpandedOrders((current) => {
      const next = new Set(current);
      if (next.has(orderId)) next.delete(orderId);
      else next.add(orderId);
      return next;
    });
  }

  return (
    <main className="flex w-full flex-1 flex-col">
      <section className="w-full bg-slate-50">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-4 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">{t("Previous Orders")}</h1>
            <p className="mt-1 text-sm text-slate-500">
              {t("Review your order history and the products in each order.")}
            </p>
          </div>
          <nav aria-label="Breadcrumb" className="flex items-center gap-3 text-sm font-bold">
            <Link className="text-slate-800 hover:text-sky-500" to="/">{t("Home")}</Link>
            <span aria-hidden="true" className="text-slate-300">/</span>
            <span aria-current="page" className="text-slate-400">{t("Previous Orders")}</span>
          </nav>
        </div>
      </section>

      <section className="w-full flex-1">
        <div className="mx-auto w-full max-w-[1200px] px-5 py-8 sm:px-8 sm:py-12 lg:px-10">
          {loading ? (
            <div className="flex min-h-64 items-center justify-center text-sky-500" role="status">
              <LoaderCircle aria-hidden="true" className="animate-spin" size={38} />
              <span className="sr-only">{t("Loading previous orders")}</span>
            </div>
          ) : error ? (
            <div className="rounded-lg border border-rose-200 bg-rose-50 p-5 text-sm text-rose-700" role="alert">
              {error}
            </div>
          ) : orders.length === 0 ? (
            <div className="flex min-h-72 flex-col items-center justify-center gap-3 rounded-xl border border-slate-100 bg-white p-8 text-center shadow-sm">
              <PackageSearch aria-hidden="true" className="text-slate-300" size={42} />
              <h2 className="text-xl font-bold text-slate-800">{t("No orders yet")}</h2>
              <p className="max-w-md text-sm leading-6 text-slate-500">
                {t("Orders you place will appear here with their products and details.")}
              </p>
              <Link
                className="mt-2 inline-flex min-h-11 items-center rounded-md bg-sky-500 px-5 text-sm font-bold text-white transition hover:bg-sky-400"
                to="/shop"
              >
                {t("Start shopping")}
              </Link>
            </div>
          ) : (
            <div className="overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[760px] border-collapse text-left">
                  <thead className="bg-slate-50 text-xs font-bold uppercase tracking-wide text-slate-500">
                    <tr>
                      <th className="px-5 py-4">{t("Order")}</th>
                      <th className="px-5 py-4">{t("Date")}</th>
                      <th className="px-5 py-4">{t("Status")}</th>
                      <th className="px-5 py-4">{t("Products")}</th>
                      <th className="px-5 py-4 text-right">{t("Total")}</th>
                      <th className="w-16 px-5 py-4">
                        <span className="sr-only">Order details</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {orders.map((order) => {
                      const expanded = expandedOrders.has(order.id);
                      return (
                        <Fragment key={order.id}>
                          <tr className="text-sm">
                            <td className="px-5 py-5 font-bold text-slate-800">#{order.id}</td>
                            <td className="whitespace-nowrap px-5 py-5 text-slate-600">
                              {formatDate(order.order_date, language)}
                            </td>
                            <td className="px-5 py-5">
                              <span className="inline-flex rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
                                {statusLabel(order.status, t)}
                              </span>
                            </td>
                            <td className="px-5 py-5 text-slate-600">
                              {t("{count} items").replace("{count}", order.products?.length || 0)}
                            </td>
                            <td className="whitespace-nowrap px-5 py-5 text-right font-bold text-slate-800">
                              {formatPrice(order.price, language)}
                            </td>
                            <td className="px-5 py-5 text-right">
                              <button
                                aria-expanded={expanded}
                                aria-label={`${expanded ? "Hide" : "Show"} details for order ${order.id}`}
                                className="rounded-md p-2 text-sky-600 transition hover:bg-sky-50"
                                onClick={() => toggleOrder(order.id)}
                                type="button"
                              >
                                {expanded ? (
                                  <ChevronUp aria-hidden="true" size={18} />
                                ) : (
                                  <ChevronDown aria-hidden="true" size={18} />
                                )}
                              </button>
                            </td>
                          </tr>
                          {expanded && (
                            <tr className="bg-slate-50/70">
                              <td className="px-5 py-5" colSpan={6}>
                                <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
                                  <table className="w-full text-left text-sm">
                                    <thead className="bg-slate-50 text-xs font-bold uppercase text-slate-500">
                                      <tr>
                                        <th className="px-4 py-3">{t("Product ID")}</th>
                                        <th className="px-4 py-3">{t("Details")}</th>
                                        <th className="px-4 py-3 text-right">{t("Quantity")}</th>
                                      </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100">
                                      {order.products?.map((product, index) => (
                                        <tr key={`${order.id}-${product.product_id}-${index}`}>
                                          <td className="px-4 py-3 font-semibold text-slate-700">
                                            {product.product_id}
                                          </td>
                                          <td className="px-4 py-3 text-slate-600">
                                            {product.detail || "—"}
                                          </td>
                                          <td className="px-4 py-3 text-right font-semibold text-slate-700">
                                            {product.count}
                                          </td>
                                        </tr>
                                      ))}
                                    </tbody>
                                  </table>
                                </div>
                              </td>
                            </tr>
                          )}
                        </Fragment>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
