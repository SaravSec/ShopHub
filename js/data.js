// Mock Product Data
const productsData = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 79.99,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop",
    description: "Premium wireless headphones with noise cancellation"
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 199.99,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop",
    description: "Fitness tracking smart watch with heart rate monitor"
  },
  {
    id: 3,
    name: "Laptop Backpack",
    price: 49.99,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=300&fit=crop",
    description: "Durable laptop backpack with multiple compartments"
  },
  {
    id: 4,
    name: "Running Shoes",
    price: 89.99,
    category: "Sports",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop",
    description: "Comfortable running shoes for daily training"
  },
  {
    id: 5,
    name: "Coffee Maker",
    price: 129.99,
    category: "Home & Kitchen",
    image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400&h=300&fit=crop",
    description: "Programmable coffee maker with thermal carafe"
  },
  {
    id: 6,
    name: "Yoga Mat",
    price: 29.99,
    category: "Sports",
    image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=300&fit=crop",
    description: "Non-slip yoga mat for home workouts"
  },
  {
    id: 7,
    name: "Bluetooth Speaker",
    price: 59.99,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=300&fit=crop",
    description: "Portable bluetooth speaker with 12-hour battery life"
  },
  {
    id: 8,
    name: "Desk Lamp",
    price: 39.99,
    category: "Home & Kitchen",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=300&fit=crop",
    description: "LED desk lamp with adjustable brightness"
  },
  {
    id: 9,
    name: "Water Bottle",
    price: 24.99,
    category: "Sports",
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=300&fit=crop",
    description: "Insulated stainless steel water bottle"
  },
  {
    id: 10,
    name: "Wireless Mouse",
    price: 34.99,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=300&fit=crop",
    description: "Ergonomic wireless mouse with precision tracking"
  },
  {
    id: 11,
    name: "Sunglasses",
    price: 69.99,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=300&fit=crop",
    description: "UV protection polarized sunglasses"
  },
  {
    id: 12,
    name: "Plant Pot Set",
    price: 34.99,
    category: "Home & Kitchen",
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400&h=300&fit=crop",
    description: "Ceramic plant pot set with drainage holes"
  },
  {
    id: 13,
    name: "Gaming Keyboard",
    price: 119.99,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=300&fit=crop",
    description: "Mechanical RGB gaming keyboard"
  },
  {
    id: 14,
    name: "Dumbbell Set",
    price: 89.99,
    category: "Sports",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&h=300&fit=crop",
    description: "Adjustable dumbbell set for home gym"
  },
  {
    id: 15,
    name: "Wall Clock",
    price: 44.99,
    category: "Home & Kitchen",
    image: "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=400&h=300&fit=crop",
    description: "Modern minimalist wall clock"
  },
  {
    id: 16,
    name: "Phone Case",
    price: 19.99,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=400&h=300&fit=crop",
    description: "Protective phone case with shock absorption"
  },
  {
    id: 17,
    name: "Tablet Stand",
    price: 29.99,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1585792180666-f7347c490ee2?w=400&h=300&fit=crop",
    description: "Adjustable aluminum tablet stand"
  },
  {
    id: 18,
    name: "Throw Pillow",
    price: 24.99,
    category: "Home & Kitchen",
    image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=400&h=300&fit=crop",
    description: "Decorative throw pillow with soft fabric"
  },
  {
    id: 19,
    name: "Fitness Tracker",
    price: 79.99,
    category: "Sports",
    image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400&h=300&fit=crop",
    description: "Waterproof fitness tracker with sleep monitoring"
  },
  {
    id: 20,
    name: "Wallet",
    price: 39.99,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&h=300&fit=crop",
    description: "Genuine leather bifold wallet"
  }
];

// Get all unique categories from products
const categories = [...new Set(productsData.map(p => p.category))];
