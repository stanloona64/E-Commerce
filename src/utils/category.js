export function slugifyCategoryPart(value) {
  return String(value)
    .trim()
    .toLocaleLowerCase("tr")
    .replaceAll("ı", "i")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function getCategoryPath(category) {
  return `/shop/${slugifyCategoryPart(category.gender)}/${slugifyCategoryPart(category.name)}/${category.id}`;
}

export function getProductPath(product, categories) {
  const category = categories.find(
    (item) => String(item.id) === String(product.category_id),
  );
  if (!category) {
    return `/product/${product.id}`;
  }

  return `${getCategoryPath(category)}/${slugifyCategoryPart(product.name)}/${product.id}`;
}

export function getCategoryGenderLabel(gender) {
  return slugifyCategoryPart(gender) === "kadin" ? "Kadın" : "Erkek";
}
