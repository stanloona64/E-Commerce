import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { getProductPath } from "../utils/category.js";

export function ProductCard({ product }) {
  const categories = useSelector((state) => state.products.categories);
  const image =
    product.images?.slice().sort((first, second) => first.index - second.index)[0]
      ?.url || product.image;
  const categoryName = categories.find(
    (category) => String(category.id) === String(product.category_id),
  )?.name;
  const price =
    typeof product.price === "number"
      ? new Intl.NumberFormat("tr-TR", {
          style: "currency",
          currency: "TRY",
        }).format(product.price)
      : product.price;

  return (
    <Link
      aria-label={`View ${product.name} details`}
      className="flex min-w-0 cursor-pointer flex-col items-center gap-3 text-center transition duration-200 hover:-translate-y-1 hover:shadow-md"
      to={getProductPath(product, categories)}
    >
      <div className="flex aspect-square w-full items-center justify-center overflow-hidden bg-slate-50">
        <img
          alt={product.name}
          className="h-full w-full object-cover transition duration-500 hover:scale-105"
          loading="lazy"
          src={image}
        />
      </div>
      <div className="flex flex-col items-center gap-2">
        <h3 className="text-sm font-bold text-slate-800">{product.name}</h3>
        <p className="text-sm text-slate-500">{categoryName || product.department}</p>
        <p className="flex items-center gap-2 text-sm font-bold">
          {product.oldPrice && (
            <span className="text-slate-400 line-through">{product.oldPrice}</span>
          )}
          <span className="text-emerald-600">{price}</span>
        </p>
      </div>
    </Link>
  );
}
