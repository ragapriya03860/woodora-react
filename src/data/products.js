const products = [
  // 🛋️ SOFAS (1–25)
  { id: 1, name: "Modern Fabric Sofa", price: 25999, category: "sofa", image: "https://images.unsplash.com/photo-1616627561839-074385245ff6" },
  { id: 2, name: "Luxury Leather Sofa", price: 45999, category: "sofa", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc" },
  { id: 3, name: "Compact Living Sofa", price: 18999, category: "sofa", image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7" },
  { id: 4, name: "Wooden Arm Sofa", price: 22999, category: "sofa", image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511" },
  { id: 5, name: "Scandinavian Sofa", price: 31999, category: "sofa", image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36" },

  { id: 6, name: "Grey Sectional Sofa", price: 48999, category: "sofa", image: "https://images.unsplash.com/photo-1617104678098-3c4e6b15e9b3" },
  { id: 7, name: "Minimalist Sofa Set", price: 33999, category: "sofa", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c" },
  { id: 8, name: "Velvet Comfort Sofa", price: 37999, category: "sofa", image: "https://images.unsplash.com/photo-1615873968403-89e068629265" },
  { id: 9, name: "Classic Wooden Sofa", price: 29999, category: "sofa", image: "https://images.unsplash.com/photo-1555041469-74d0d58b4a42" },
  { id: 10, name: "Recliner Sofa", price: 55999, category: "sofa", image: "https://images.unsplash.com/photo-1598300051422-52d5d3f2b77b" },

  { id: 11, name: "Two Seater Sofa", price: 19999, category: "sofa", image: "https://images.unsplash.com/photo-1615874959474-d609969a20ed" },
  { id: 12, name: "Three Seater Sofa", price: 28999, category: "sofa", image: "https://images.unsplash.com/photo-1600585154084-4e5fe7c39198" },
  { id: 13, name: "Urban Lounge Sofa", price: 35999, category: "sofa", image: "https://images.unsplash.com/photo-1615873968403-89e068629265" },
  { id: 14, name: "Premium Cushion Sofa", price: 31999, category: "sofa", image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511" },
  { id: 15, name: "Comfort Plus Sofa", price: 27999, category: "sofa", image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36" },

  { id: 16, name: "Elegant Living Sofa", price: 34999, category: "sofa", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc" },
  { id: 17, name: "Brown Leather Sofa", price: 46999, category: "sofa", image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7" },
  { id: 18, name: "Classic Comfort Sofa", price: 25999, category: "sofa", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c" },
  { id: 19, name: "Royal Sofa Set", price: 51999, category: "sofa", image: "https://images.unsplash.com/photo-1598300051422-52d5d3f2b77b" },
  { id: 20, name: "Soft Touch Sofa", price: 23999, category: "sofa", image: "https://images.unsplash.com/photo-1616627561839-074385245ff6" },

  { id: 21, name: "Luxury Lounge Sofa", price: 44999, category: "sofa", image: "https://images.unsplash.com/photo-1615874959474-d609969a20ed" },
  { id: 22, name: "Premium Wooden Sofa", price: 39999, category: "sofa", image: "https://images.unsplash.com/photo-1600585154084-4e5fe7c39198" },
  { id: 23, name: "Urban Chic Sofa", price: 36999, category: "sofa", image: "https://images.unsplash.com/photo-1555041469-74d0d58b4a42" },
  { id: 24, name: "Soft Grey Sofa", price: 29999, category: "sofa", image: "https://images.unsplash.com/photo-1617104678098-3c4e6b15e9b3" },
  { id: 25, name: "Designer Sofa", price: 57999, category: "sofa", image: "https://images.unsplash.com/photo-1615873968403-89e068629265" },

  // 🍽️ DINING (26–50)
  { id: 26, name: "4 Seater Dining Table", price: 24999, category: "dining", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc" },
  { id: 27, name: "6 Seater Dining Set", price: 35999, category: "dining", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c" },
  { id: 28, name: "Wooden Dining Table", price: 28999, category: "dining", image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511" },
  { id: 29, name: "Glass Top Dining", price: 32999, category: "dining", image: "https://images.unsplash.com/photo-1615874959474-d609969a20ed" },
  { id: 30, name: "Minimal Dining Set", price: 26999, category: "dining", image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36" },

  { id: 31, name: "Classic Dining Table", price: 29999, category: "dining", image: "https://images.unsplash.com/photo-1555041469-74d0d58b4a42" },
  { id: 32, name: "Luxury Dining Set", price: 45999, category: "dining", image: "https://images.unsplash.com/photo-1600585154084-4e5fe7c39198" },
  { id: 33, name: "Compact Dining Table", price: 21999, category: "dining", image: "https://images.unsplash.com/photo-1616627561839-074385245ff6" },
  { id: 34, name: "Round Dining Table", price: 27999, category: "dining", image: "https://images.unsplash.com/photo-1617104678098-3c4e6b15e9b3" },
  { id: 35, name: "Designer Dining Set", price: 49999, category: "dining", image: "https://images.unsplash.com/photo-1598300051422-52d5d3f2b77b" },

  // 🛏️ BEDROOM (51–75)
  { id: 51, name: "Queen Size Bed", price: 32999, category: "bedroom", image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511" },
  { id: 52, name: "King Size Bed", price: 44999, category: "bedroom", image: "https://images.unsplash.com/photo-1615874959474-d609969a20ed" },
  { id: 53, name: "Wooden Bed Frame", price: 27999, category: "bedroom", image: "https://images.unsplash.com/photo-1600585154084-4e5fe7c39198" },
  { id: 54, name: "Luxury Bedroom Set", price: 69999, category: "bedroom", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc" },
  { id: 55, name: "Modern Storage Bed", price: 38999, category: "bedroom", image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7" },

  // 🏠 HALL (76–100)
  { id: 76, name: "Wooden Center Table", price: 11999, category: "hall", image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e" },
  { id: 77, name: "TV Unit", price: 18999, category: "hall", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c" },
  { id: 78, name: "Bookshelf Unit", price: 14999, category: "hall", image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36" },
  { id: 79, name: "Wall Mounted Shelf", price: 7999, category: "hall", image: "https://images.unsplash.com/photo-1616627561839-074385245ff6" },
  { id: 80, name: "Luxury Hall Set", price: 54999, category: "hall", image: "https://images.unsplash.com/photo-1598300051422-52d5d3f2b77b" }
];

export default products;
