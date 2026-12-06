import { Link } from "react-router-dom";
import { Minus, Plus, ShoppingCart, Trash2 } from "lucide-react";
import { useDispatch } from "react-redux";
import {
  removeProductFromCart,
  setCartProductChecked,
  setCartProductCount,
} from "../store/shoppingCart.js";
import { getProductPath } from "../utils/category.js";
import { useLanguage } from "../i18n/LanguageContext.jsx";

function formatPrice(price, language) {
  if (typeof price !== "number") return price;
  return new Intl.NumberFormat(language === "tr" ? "tr-TR" : "en-US", {
    style: "currency",
    currency: "TRY",
  }).format(price);
}

export function CartDropdown({ cart, categories, onClose }) {
  const dispatch = useDispatch();
  const { language, t } = useLanguage();

  return (
    <div
      aria-label={t("Shopping cart items")}
      className="absolute right-0 top-full z-40 mt-3 w-[min(92vw,24rem)] rounded-lg border border-slate-100 bg-white p-4 text-slate-800 shadow-xl"
      role="dialog"
    >
      <h2 className="mb-3 text-base font-bold">{t("Shopping Cart")}</h2>
      {cart.length === 0 ? (
        <div className="flex flex-col items-center gap-3 py-8 text-center">
          <ShoppingCart aria-hidden="true" className="text-slate-300" size={30} />
          <p className="text-sm text-slate-500">{t("Your cart is empty.")}</p>
        </div>
      ) : (
        <>
          <ul className="max-h-[min(60vh,26rem)] divide-y divide-slate-100 overflow-y-auto">
            {cart.map(({ count, checked, product }) => {
              const image =
                product.images
                  ?.slice()
                  .sort((first, second) => first.index - second.index)[0]?.url ||
                product.image;
              const productPath = getProductPath(product, categories);

              return (
                <li className="flex gap-3 py-3" key={product.id}>
                  <input
                    aria-label={`Select ${product.name}`}
                    checked={checked}
                    className="mt-1 accent-sky-500"
                    onChange={(event) =>
                      dispatch(
                        setCartProductChecked(product.id, event.target.checked),
                      )
                    }
                    type="checkbox"
                  />
                  <Link
                    aria-label={`View ${product.name}`}
                    className="h-16 w-16 shrink-0 overflow-hidden rounded bg-slate-50"
                    onClick={onClose}
                    to={productPath}
                  >
                    {image && (
                      <img
                        alt=""
                        className="h-full w-full object-cover"
                        src={image}
                      />
                    )}
                  </Link>
                  <div className="min-w-0 flex-1">
                    <Link
                      className="line-clamp-2 text-sm font-semibold hover:text-sky-500"
                      onClick={onClose}
                      to={productPath}
                    >
                      {product.name}
                    </Link>
                    <p className="mt-1 text-xs font-medium text-slate-500">
                      {formatPrice(product.price, language)}
                    </p>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <button
                          aria-label={`Decrease ${product.name} quantity`}
                          className="flex h-6 w-6 items-center justify-center rounded border border-slate-200"
                          onClick={() =>
                            dispatch(setCartProductCount(product.id, count - 1))
                          }
                          type="button"
                        >
                          <Minus aria-hidden="true" size={12} />
                        </button>
                        <span className="min-w-4 text-center text-xs font-bold">
                          {count}
                        </span>
                        <button
                          aria-label={`Increase ${product.name} quantity`}
                          className="flex h-6 w-6 items-center justify-center rounded border border-slate-200"
                          onClick={() =>
                            dispatch(setCartProductCount(product.id, count + 1))
                          }
                          type="button"
                        >
                          <Plus aria-hidden="true" size={12} />
                        </button>
                      </div>
                      <button
                        aria-label={`Remove ${product.name} from cart`}
                        className="text-slate-400 transition hover:text-rose-500"
                        onClick={() => dispatch(removeProductFromCart(product.id))}
                        type="button"
                      >
                        <Trash2 aria-hidden="true" size={16} />
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
          <Link
            className="mt-3 flex min-h-10 items-center justify-center rounded-md border border-sky-500 px-4 text-sm font-bold text-sky-600 transition hover:bg-sky-50"
            onClick={onClose}
            to="/shop"
          >
            {t("Continue shopping")}
          </Link>
          <Link
            className="mt-2 flex min-h-10 items-center justify-center rounded-md bg-sky-500 px-4 text-sm font-bold text-white transition hover:bg-sky-400"
            onClick={onClose}
            to="/cart"
          >
            {t("View full cart")}
          </Link>
        </>
      )}
    </div>
  );
}
