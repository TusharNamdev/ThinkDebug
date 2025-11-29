import { useContext } from "react";
import { WishlistContext } from "../context/WishlistContext";
import { CartContext } from "../context/CartContext";
import { FaTrash, FaShoppingCart } from "react-icons/fa";

export default function WishlistModal({ close }) {
    const { wishlist, toggleWishlist } = useContext(WishlistContext);
    const { addToCart } = useContext(CartContext);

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

                <h2 className="text-xl font-bold mb-4">My Wishlist</h2>

                {wishlist.length === 0 ? (
                    <p className="text-gray-500 text-center py-10 text-lg">Your wishlist is empty</p>
                ) : (
                    <div className="space-y-4">
                        {wishlist.map((item) => (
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

                                {/* TITLE */}
                                <div className="flex-1 ml-3">
                                    <p className="text-sm font-medium">
                                        {item.title.length > 25
                                            ? item.title.slice(0, 25) + "..."
                                            : item.title}
                                    </p>
                                    <p className="text-orange-600 font-semibold text-sm">${item.price}</p>
                                </div>

                                {/* ADD TO CART */}
                                <button
                                    onClick={() => addToCart(item)}
                                    className="bg-orange-500 text-white p-2 rounded hover:bg-orange-600"
                                >
                                    <FaShoppingCart />
                                </button>

                                {/* REMOVE FROM WISHLIST */}
                                <button
                                    onClick={() => toggleWishlist(item)}
                                    className="text-red-500 ml-3"
                                >
                                    <FaTrash />
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
