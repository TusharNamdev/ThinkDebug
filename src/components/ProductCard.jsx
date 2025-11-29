import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";
import { FaHeart, FaRegHeart, FaPlus, FaTrash } from "react-icons/fa";
import { GoCheck } from "react-icons/go";

export default function ProductCard({ product }) {
  const { cart, addToCart, removeFromCart } = useContext(CartContext);
  const { wishlist, toggleWishlist } = useContext(WishlistContext);

  const exists = wishlist.some((w) => w.id === product.id);

  // Check if item exists in cart
  const cartItem = cart.find((item) => item.id === product.id);
  const qty = cartItem ? cartItem.qty : 0;

  return (
    <div className="relative bg-white rounded-xl shadow-md hover:shadow-xl transition p-4">

      {/* WISHLIST HEART */}
      <div
        className="absolute top-3 right-3 cursor-pointer"
        onClick={() => toggleWishlist(product)}
      >
        {exists ? (
          <FaHeart className="text-red-500 text-lg" />
        ) : (
          <FaRegHeart className="text-gray-400 text-lg" />
        )}
      </div>

      {/* PRODUCT IMAGE */}
      <img
        src={product.image}
        alt={product.title}
        className="h-36 w-full object-contain mb-3"
      />

      {/* PRODUCT TITLE */}
      <p className="font-semibold text-gray-800 text-sm leading-tight">
        {product.title.length > 25
          ? product.title.slice(0, 25) + "..."
          : product.title}
      </p>

      {/* PRICE */}
      <p className="text-blue-600 text-sm font-semibold mt-1">
        From ${product.price}
      </p>

      {/* ADD TO CART OR QTY BAR */}
      {!cartItem ? (
        <button
          onClick={() => addToCart(product)}
          className="w-full bg-orange-500 text-white py-2 mt-3 rounded-lg flex items-center justify-center gap-2 font-semibold text-sm tracking-wide"
        >
          <span className="text-lg">⚡</span> ADD TO CART
        </button>
      ) : (
        <div className="w-full bg-orange-500 mt-3 rounded-lg flex items-center justify-between px-3 py-2 text-white">

          {/* DELETE ICON */}
          <button onClick={() => removeFromCart(product.id)}>
            <FaTrash className="text-white text-sm" />
          </button>

          {/* QUANTITY */}
          <span className="font-semibold text-sm">{qty}</span>

          {/* PLUS BUTTON */}
          <button onClick={() => addToCart(product)}>
            <FaPlus className="text-white text-sm" />
          </button>
        </div>
      )}

      {/* ADDED TO CART MESSAGE */}
      {cartItem && (
        <p className="text-green-600 text-xs font-medium mt-2 flex items-center gap-1">
          <GoCheck /> Added To Cart
        </p>
      )}
    </div>
  );
}
