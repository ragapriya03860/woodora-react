// const Cart = () => {
//   return (
//     <div className="cart">
//       <h2>Your Cart</h2>
//       <p>Items you add will appear here.</p>
//     </div>
//   );
// };

// export default Cart;

// import { useContext } from "react";
// import { CartContext } from "../context/CartContext";
// import "../styles/Cart.css";


// const Cart = () => {
//   const { cart, removeFromCart } = useContext(CartContext);

//   if (cart.length === 0) {
//     return (
//       <div className="cart">
//         <h2>Your Cart is Empty</h2>
//         <p>Add some furniture to see it here.</p>
//       </div>
//     );
//   }

//   return (
//     <div className="cart">
//       <h2>Your Cart</h2>
//       {cart.map(item => (
//         <div key={item.id} className="cart-item">
//           <img src={item.image} alt={item.name} width="100" />
//           <div>
//             <h3>{item.name}</h3>
//             <p>₹ {item.price} x {item.qty}</p>
//             <button onClick={() => removeFromCart(item.id)}>Remove</button>
//           </div>
//         </div>
//       ))}

//       <h3>
//         Total: ₹ {cart.reduce((acc, item) => acc + item.price * item.qty, 0)}
//       </h3>
//     </div>
//   );
// };

// export default Cart;
// import { useContext } from "react";
// import { CartContext } from "../context/CartContext";
// import "../styles/Cart.css";

// const Cart = () => {
//   const { cartItems, removeFromCart } = useContext(CartContext);

//   const totalPrice = cartItems.reduce((acc, item) => acc + item.price, 0);

//   return (
//     <div className="cart-container">
//       <h2>Your Cart</h2>
//       {cartItems.length === 0 ? (
//         <p className="empty-cart">Your cart is empty 😔</p>
//       ) : (
//         <div className="cart-grid">
//           {cartItems.map((item) => (
//             <div key={item.id} className="cart-card">
//               <img src={item.image} alt={item.name} />
//               <div className="cart-info">
//                 <h3>{item.name}</h3>
//                 <p>₹ {item.price}</p>
//                 <button onClick={() => removeFromCart(item.id)}>Remove</button>
//               </div>
//             </div>
//           ))}
//           <div className="cart-summary">
//             <h3>Total: ₹ {totalPrice}</h3>
//             <button className="checkout-btn">Proceed to Checkout</button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Cart;


// import { useContext } from "react";
// import { CartContext } from "../context/CartContext";
// import "../styles/Cart.css"; // Make sure this file exists

// const Cart = () => {
//   const { cartItems, removeFromCart } = useContext(CartContext);

//   // Safely calculate total price
//   const totalPrice = cartItems?.reduce((acc, item) => acc + item.price, 0) || 0;

//   return (
//     <div className="cart-container">
//       <h2>Your Shopping Cart</h2>

//       {cartItems?.length === 0 ? (
//         <p className="empty-cart">Your cart is empty 😔</p>
//       ) : (
//         <>
//           <div className="cart-items">
//             {cartItems.map((item) => (
//               <div className="cart-item" key={item.id}>
//                 <img src={item.image} alt={item.name} className="cart-item-img" />
//                 <div className="cart-item-details">
//                   <h4>{item.name}</h4>
//                   <p>₹ {item.price}</p>
//                   <button
//                     className="remove-btn"
//                     onClick={() => removeFromCart(item.id)}
//                   >
//                     Remove
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>

//           <div className="cart-summary">
//             <h3>Total: ₹ {totalPrice}</h3>
//             <button className="checkout-btn">Proceed to Checkout</button>
//           </div>
//         </>
//       )}
//     </div>
//   );
// };

// export default Cart;
// import { useContext } from "react";
// import { CartContext } from "../context/CartContext";
// import "../styles/Cart.css";

// const Cart = () => {
//   const { cartItems, removeFromCart, clearCart } = useContext(CartContext);

//   // If cartItems is undefined, default to empty array
//   const items = cartItems || [];

//   const totalPrice = items.reduce((sum, item) => sum + item.price, 0);

//   return (
//     <div className="cart-page">
//       <h2>Your Cart</h2>

//       {items.length === 0 ? (
//         <p>Your cart is empty.</p>
//       ) : (
//         <>
//           <div className="cart-items">
//             {items.map((item) => (
//               <div key={item.id} className="cart-item">
//                 <img src={item.image} alt={item.name} />
//                 <div className="cart-info">
//                   <h3>{item.name}</h3>
//                   <p>₹{item.price}</p>
//                   <button onClick={() => removeFromCart(item.id)}>Remove</button>
//                 </div>
//               </div>
//             ))}
//           </div>

//           <div className="cart-summary">
//             <h3>Total: ₹{totalPrice}</h3>
//             <button onClick={clearCart}>Clear Cart</button>
//           </div>
//         </>
//       )}
//     </div>
//   );
// };

// export default Cart;
// import { useContext } from "react";
// import { CartContext } from "../context/CartContext";
// import "../styles/Cart.css";
// import { CiTextAlignCenter } from "react-icons/ci";

// const Cart = () => {
//   const { cartItems, removeFromCart, clearCart } = useContext(CartContext);
//   const items = cartItems || [];
//   const totalPrice = items.reduce((sum, item) => sum + item.price, 0);

//   return (
//     <div className="cart-page">
//       <h2>Your Cart</h2>

//       {items.length === 0 ? (
//         <p>Your cart is empty.</p>
//       ) : (
//         <>
//           <div className="cart-items">
//             {items.map((item) => (
//               <div key={item.id} className="cart-item">
//                 <img src={item.image} alt={item.name} />
//                 <div className="cart-info">
//                   <h3>{item.name}</h3>
//                   <p>₹{item.price}</p>
//                   <button onClick={() => removeFromCart(item.id)}>Remove</button>
//                 </div>
//               </div>
//             ))}
//           </div>

//           <div className="cart-summary">
//             <h3>Total: ₹{totalPrice}</h3>
//             <button onClick={clearCart}>Clear Cart</button>
//           </div>
//         </>
//       )}
//     </div>
//   );
// };

// export default Cart;

import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import "../styles/Cart.css";

const Cart = () => {
  const { cartItems, removeFromCart, clearCart } = useContext(CartContext);

  const totalPrice = cartItems?.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-page">
      {cartItems?.length === 0 ? (
        <div className="empty-cart">
          <h2>Your Cart is Empty</h2>
          <p>Looks like you haven’t added any furniture yet.</p>
          <img
  src="https://cdn-icons-png.flaticon.com/512/1170/1170678.png"
  alt="Empty Cart"
/>
        </div>
      ) : (
        <div className="cart-items">
          {cartItems.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} />
              <div className="cart-item-info">
                <h3>{item.name}</h3>
                <p>₹{item.price}</p>
                <p>Quantity: {item.quantity}</p>
                <button onClick={() => removeFromCart(item.id)}>
                  Remove
                </button>
              </div>
            </div>
          ))}
          <div className="cart-total">
            <h3>Total: ₹{totalPrice}</h3>
            <button onClick={clearCart}>Clear Cart</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
