import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { FaPlus, FaMinus, FaTrash } from "react-icons/fa";

export default function CartModal({ close }) {
  const { cart, addToCart, removeFromCart, decreaseQty } = useContext(CartContext);

  // Total price calculation
  const total = cart.reduce((acc, item) => acc + item.price * item.qty, 0).toFixed(2);

  return (
    <div
      className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-[9999] p-4"
      onClick={close}
    >
      <div
        className="bg-white w-full max-w-md rounded-xl shadow-2xl p-6 relative max-h-[80vh] overflow-y-scroll scrollbar-hide"
        onClick={(e) => e.stopPropagation()}
      >


        {/* CLOSE BUTTON */}
        <button
          onClick={close}
          className="absolute right-3 top-3 text-gray-600 hover:text-black text-2xl"
        >
          ×
        </button>

        <h2 className="text-xl font-bold mb-4">Your Cart</h2>

        {cart.length === 0 ? (
          <p className="text-gray-500 text-center py-10 text-lg">Your cart is empty</p>
        ) : (
          <div className="space-y-4">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between border p-3 rounded-lg"
              >
                {/* IMAGE */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-14 w-14 object-contain"
                />

                {/* TITLE & PRICE */}
                <div className="flex-1 ml-3">
                  <p className="text-sm font-medium">
                    {item.title.length > 25 ? item.title.slice(0, 25) + "..." : item.title}
                  </p>
                  <p className="text-orange-600 font-semibold text-sm">${item.price}</p>
                </div>

                {/* QUANTITY CONTROL */}
                <div className="flex items-center gap-2">

                  {/* DECREASE */}
                  <button
                    onClick={() => decreaseQty(item.id)}
                    className="bg-gray-200 p-2 rounded hover:bg-gray-300"
                  >
                    <FaMinus className="text-sm" />
                  </button>

                  {/* QTY */}
                  <span className="w-6 text-center font-semibold">{item.qty}</span>

                  {/* INCREASE */}
                  <button
                    onClick={() => addToCart(item)}
                    className="bg-orange-500 text-white p-2 rounded hover:bg-orange-600"
                  >
                    <FaPlus className="text-sm" />
                  </button>

                  {/* DELETE */}
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 ml-2"
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TOTAL PRICE */}
        {cart.length > 0 && (
          <div className="mt-6 border-t pt-4">
            <div className="flex justify-between text-lg font-semibold">
              <span>Total:</span>
              <span>${total}</span>
            </div>

            <button className="w-full bg-orange-500 text-white py-3 rounded-lg font-semibold mt-4">
              Buy Now
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
