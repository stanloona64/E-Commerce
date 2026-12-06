import fakeStoreApi from "../services/fakeStoreApi.js";

const TRY_PRICE_MULTIPLIER = 35;
const fakeStoreCategoryByGender = {
  erkek: "men's clothing",
  kadin: "women's clothing",
};

function normalizeFakeStoreProduct(product, gender) {
  if (
    !Number.isInteger(Number(product?.id)) ||
    typeof product.title !== "string" ||
    typeof product.image !== "string" ||
    !Number.isFinite(Number(product.price))
  ) {
    throw new Error("Fake Store API returned an invalid product.");
  }

  return {
    id: `fakestore-${product.id}`,
    external_id: Number(product.id),
    source: "fakestore",
    category_id: `fakestore-${gender}`,
    gender,
    department: gender === "erkek" ? "Men's clothing" : "Women's clothing",
    name: product.title,
    description: product.description || "",
    price: Math.round(Number(product.price) * TRY_PRICE_MULTIPLIER),
    stock: null,
    rating: Number(product.rating?.rate) || 0,
    review_count: Number(product.rating?.count) || 0,
    images: [{ url: product.image, index: 0 }],
  };
}

export async function fetchFakeStoreProducts(gender) {
  const category = fakeStoreCategoryByGender[gender];
  if (!category) {
    throw new Error(`Unsupported Fake Store gender: ${gender}`);
  }

  const { data } = await fakeStoreApi.get(
    `/products/category/${encodeURIComponent(category)}`,
  );
  if (!Array.isArray(data)) {
    throw new Error("Fake Store API product response must be an array.");
  }

  return data.map((product) => normalizeFakeStoreProduct(product, gender));
}

export async function fetchFakeStoreProductById(productId) {
  const match = /^fakestore-(\d+)$/.exec(String(productId));
  if (!match) {
    throw new Error(`Invalid Fake Store product ID: ${productId}`);
  }

  const { data } = await fakeStoreApi.get(`/products/${match[1]}`);
  const gender =
    data?.category === "men's clothing"
      ? "erkek"
      : data?.category === "women's clothing"
        ? "kadin"
        : null;
  if (!gender) {
    throw new Error("Fake Store product is not in a men's or women's clothing category.");
  }

  return normalizeFakeStoreProduct(data, gender);
}

export function filterFakeStoreProducts(products, categoryName) {
  const categoryKeywords = {
    ayakkabi: ["shoe", "sneaker", "boot"],
    ceket: ["jacket", "coat", "blazer"],
    elbise: ["dress"],
    etek: ["skirt"],
    gomlek: ["shirt", "blouse"],
    kazak: ["sweater", "knit"],
    pantalon: ["trouser", "pants", "jeans"],
    tisort: ["t-shirt", "tshirt", "tee"],
  };
  const keywords = categoryKeywords[categoryName];
  if (!keywords) {
    return products;
  }

  return products.filter((product) =>
    keywords.some((keyword) =>
      `${product.name} ${product.description}`.toLocaleLowerCase("en").includes(keyword),
    ),
  );
}
