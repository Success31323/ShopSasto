export const products = [
  {
    id: 1,
    name: "Fresh Organic Apples",
    brand: "Bingo",
    price: 14.99,
    oldPrice: 19.99,
    rating: 4,
    category: "Fruits & Vegetables",
    image: "/fruits.png",
    stock: 20,
    description: "Crisp, juicy apples picked fresh from local farms. Great for snacking, salads and baking.",
    reviews: 0,
    images: ["/fruits.png", "/fruits.png"], // main + thumbnails
  },

  {
    id: 2,
    name: "Premium Chicken Cuts",
    brand: "FreshFarm",
    price: 9.5,
    oldPrice: 12,
    rating: 5,
    category: "Meats & Seafood",
    image: "/meat.png",
    stock: 8,
  },
  {
    id: 3,
    name: "Whole Wheat Bread",
    brand: "BakeHouse",
    price: 3.2,
    oldPrice: 4,
    rating: 4,
    category: "Breads & Bakery",
    image: "/bakery.png",
    stock: 30,
  },
  {
    id: 4,
    name: "Breakfast Cereal Box",
    brand: "Crunchy",
    price: 5.75,
    oldPrice: 6.5,
    rating: 3,
    category: "Breakfast & Dairy",
    image: "/breakfast.png",
    stock: 0,
  },
  {
    id: 5,
    name: "Chocolate Biscuits",
    brand: "Snackly",
    price: 2.5,
    oldPrice: 3,
    rating: 4,
    category: "Biscuits & Snacks",
    image: "/biscuits.png",
    stock: 50,
  },
  {
    id: 6,
    name: "Frozen Mixed Veggies",
    brand: "IceFresh",
    price: 4.25,
    oldPrice: 5,
    rating: 4,
    category: "Frozen Foods",
    image: "/frozen.png",
    stock: 15,
  },
];

export function getAllProducts() {
  return products;
}


export function getProductById(id) {
  return products.find((p) => p.id === Number(id));
}

