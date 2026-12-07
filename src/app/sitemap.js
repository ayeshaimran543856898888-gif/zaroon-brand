import { products } from "@/data/products";

export default async function sitemap() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://zaroon.pk";

  const staticRoutes = [
    "",
    "/mens",
    "/womens",
    "/juniors",
    "/collection/t-shirts",
    "/collection/shirts",
    "/collection/sweatshirts",
    "/collection/pants",
    "/collection/trousers",
    "/collection/accessories",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "daily" : "weekly",
    priority: route === "" ? 1.0 : 0.8,
  }));

  const productRoutes = products
    .filter((product) => Boolean(product && product.slug))
    .map((product) => ({
      url: `${baseUrl}/products/${product.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.7,
    }));

  return [...staticRoutes, ...productRoutes];
}

