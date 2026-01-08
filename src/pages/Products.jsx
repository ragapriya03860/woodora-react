// import { useState } from "react";
// import productsData from "../data/products";
// import ProductCard from "../components/ProductCard";

// const Products = () => {
//   const [search, setSearch] = useState("");
//   const [category, setCategory] = useState("all");
//   const [cart, setCart] = useState([]);

//   const addToCart = (product) => {
//     setCart([...cart, product]);
//   };

//   const filteredProducts = productsData.filter((item) => {
//     return (
//       item.name.toLowerCase().includes(search.toLowerCase()) &&
//       (category === "all" || item.category === category)
//     );
//   });

//   return (
//     <div className="products">
//       <h2>Our Furniture Collection</h2>

//       <input
//         type="text"
//         placeholder="Search furniture..."
//         onChange={(e) => setSearch(e.target.value)}
//       />

//       <select onChange={(e) => setCategory(e.target.value)}>
//         <option value="all">All</option>
//         <option value="sofa">Sofa</option>
//         <option value="bedroom">Bedroom</option>
//         <option value="dining">Dining</option>
//         <option value="hall">Hall</option>
//       </select>

//       <div className="product-grid">
//         {filteredProducts.map((item) => (
//           <ProductCard
//             key={item.id}
//             product={item}
//             addToCart={addToCart}
//           />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Products;

// import React from "react";
// import "./Products.css";
// import products from "../data/products"; // adjust path if needed

// const Products = () => {
//   return (
//     <div className="products-page">
//       <h2 className="products-title">Our Collection</h2>

//       <div className="products-grid">
//         {products.map((item) => (
//           <div className="product-card" key={item.id}>
//             <img
//               src={item.image}
//               alt={item.name}
//               className="product-img"
//             />

//             <h3>{item.name}</h3>
//             <p>₹ {item.price}</p>
//             <button>Add to Cart</button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Products;


// import { useState, useContext } from "react";
// import productsData from "../data/products";
// import ProductCard from "../components/ProductCard";
// import { CartContext } from "../context/CartContext";
// import "../styles/Products.css";



// const Products = () => {
//   const [search, setSearch] = useState("");
//   const [category, setCategory] = useState("all");
//   const { addToCart } = useContext(CartContext); // ✅ use context

//   const filteredProducts = productsData.filter((item) => {
//     return (
//       item.name.toLowerCase().includes(search.toLowerCase()) &&
//       (category === "all" || item.category === category)
//     );
//   });

//   return (
//     <div className="products">
//       <h2>Our Furniture Collection</h2>

//       <input
//         type="text"
//         placeholder="Search furniture..."
//         onChange={(e) => setSearch(e.target.value)}
//       />

//       <select onChange={(e) => setCategory(e.target.value)}>
//         <option value="all">All</option>
//         <option value="sofa">Sofa</option>
//         <option value="bedroom">Bedroom</option>
//         <option value="dining">Dining</option>
//         <option value="hall">Hall</option>
//       </select>

//       <div className="product-grid">
//         {filteredProducts.map((item) => (
//           <ProductCard
//             key={item.id}
//             product={item}
//             addToCart={addToCart} // ✅ pass context function
//           />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Products;
import { useState, useContext } from "react";
import productsData from "../data/products";
import { CartContext } from "../context/CartContext";
import ProductCard from "../components/ProductCard";
import "../styles/Products.css";

const Products = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const { addToCart } = useContext(CartContext);

  const filteredProducts = productsData.filter(
    (item) =>
      item.name.toLowerCase().includes(search.toLowerCase()) &&
      (category === "all" || item.category === category)
  );

  return (
    <div className="products">
      <h2>Our Furniture Collection</h2>

      <input 
        type="text"
        placeholder="Search furniture..."
        onChange={(e) => setSearch(e.target.value)}
      />

      <select onChange={(e) => setCategory(e.target.value)}>
        <option value="all">All</option>
        <option value="sofa">Sofa</option>
        <option value="bedroom">Bedroom</option>
        <option value="dining">Dining</option>
        <option value="hall">Hall</option>
      </select>

      <div className="product-grid">
        {filteredProducts.map((item) => (
          <ProductCard key={item.id} product={item} addToCart={addToCart} />
        ))}
      </div>
    </div>
  );
};

export default Products;
