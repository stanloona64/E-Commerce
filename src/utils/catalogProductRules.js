import { slugifyCategoryPart } from "./category.js";
import catalogApi from "../services/catalogApi.js";

const hiddenCategories = new Set([
  "kadin:etek",
  "kadin:pantalon",
  "erkek:kazak",
]);
const excludedProductIds = new Set(["194", "196", "321"]);
const relocatedMenShoeTerms = ["aerolite", "eightyone", "jumper", "erkek"];

export function isHiddenCatalogCategory(category) {
  const gender =
    category.gender === "k" ? "kadin" : category.gender === "e" ? "erkek" : category.gender;
  return hiddenCategories.has(
    `${slugifyCategoryPart(gender)}:${slugifyCategoryPart(category.title || category.name)}`,
  );
}

export function isHiddenCatalogCategoryRoute(gender, name) {
  return hiddenCategories.has(
    `${slugifyCategoryPart(gender)}:${slugifyCategoryPart(name)}`,
  );
}

export function isExcludedCatalogProduct(product) {
  return (
    excludedProductIds.has(String(product.id)) ||
    `${product.name || ""} ${product.description || ""}`
      .toLocaleLowerCase("tr")
      .includes("siyah regular astar detaylı dokuma blazer ceket")
  );
}

export function isRelocatedMenShoe(product, categories) {
  const sourceCategory = categories.find(
    (category) => String(category.id) === String(product.category_id),
  );
  if (
    !sourceCategory ||
    slugifyCategoryPart(sourceCategory.gender) !== "kadin" ||
    slugifyCategoryPart(sourceCategory.name) !== "ayakkabi"
  ) {
    return false;
  }

  const searchableText = `${product.name || ""} ${product.description || ""}`
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
  return relocatedMenShoeTerms.some((term) => searchableText.includes(term));
}

export function normalizeCatalogProduct(product, categories) {
  if (isExcludedCatalogProduct(product)) {
    return null;
  }

  if (isRelocatedMenShoe(product, categories)) {
    const mensShoes = categories.find(
      (category) =>
        slugifyCategoryPart(category.gender) === "erkek" &&
        slugifyCategoryPart(category.name) === "ayakkabi",
    );
    if (mensShoes) {
      return { ...product, category_id: mensShoes.id };
    }
  }

  return product;
}

export function getCatalogCategoryId(categories, gender, name) {
  return categories.find(
    (category) =>
      slugifyCategoryPart(category.gender) === gender &&
      slugifyCategoryPart(category.name) === name,
  )?.id;
}

export async function fetchCatalogCategoryProducts(categoryId, categories) {
  const pageSize = 100;
  const products = [];
  let offset = 0;
  let total = 0;

  do {
    const { data } = await catalogApi.get("/products", {
      params: { category: categoryId, limit: pageSize, offset },
    });
    if (
      !Array.isArray(data?.products) ||
      !Number.isFinite(Number(data.total))
    ) {
      throw new Error("Catalog API response must contain products and total.");
    }

    products.push(...data.products);
    total = Number(data.total);
    offset += data.products.length;
  } while (offset < total && offset > 0);

  return products
    .map((product) => normalizeCatalogProduct(product, categories))
    .filter(Boolean);
}
