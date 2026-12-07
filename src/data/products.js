export const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 4500,
    category: "electronics",
    image: "/products/p1.jpg",
    description: "Over-ear, 30h battery, deep bass.",
    stock: 12,
  },
  {
    id: 2,
    name: "Running Shoes",
    price: 3200,
    category: "fashion",
    image: "/products/p2.jpg",
    description: "Light, breathable, great grip.",
    stock: 0,
  },
];

export function getAllProducts() {
  return products;
}

export function getProductById(id) {
  return products.find((p) => p.id === Number(id));
}

export function getRelatedProducts(product, limit = 6) {
  return products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, limit);
}