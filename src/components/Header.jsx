import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";
import {
  FaHeart,
  FaShoppingCart,
  FaSearch,
  FaUser,
  FaChevronDown,
  FaBars,
  FaTimes,
} from "react-icons/fa";

export default function Header({ openCart, onSearch, openWishlist  }) {
  const { cart } = useContext(CartContext);
  const { wishlist } = useContext(WishlistContext);

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");

  const handleSearch = () => {
    if (onSearch) onSearch(searchValue);
  };

  return (
    <header className="w-full bg-white shadow sticky top-0 z-50">

      <div className="max-w-7xl mx-auto flex items-center justify-between py-4 px-4">

        {/* LOGO */}
        <a href="/" className="flex items-center">
          <img src="/logo.png" alt="Logo" className="h-12" />
        </a>

        {/* MOBILE LEFT BUTTONS */}
        <div className="flex items-center gap-4 md:hidden">

          {/* Search icon (mobile) */}
          <button
            className="text-xl"
            onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
          >
            <FaSearch />
          </button>

          {/* Hamburger */}
          <button
            className="text-xl"
            onClick={() => setMobileMenu(!mobileMenu)}
          >
            {mobileMenu ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* DESKTOP SEARCH BAR */}
        <div className="hidden md:flex items-center w-full max-w-xl mx-6">
          <input
            type="text"
            placeholder="Search for Products, Brands and More"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            className="w-full border border-gray-300 px-4 py-2 rounded-l-xl focus:outline-none"
          />
          <button
            onClick={handleSearch}
            className="bg-orange-500 h-10 px-5 py-2 rounded-r-xl"
          >
            <FaSearch className="text-white text-lg" />
          </button>
        </div>

        {/* RIGHT SIDE (DESKTOP ONLY) */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium">

          {/* PROFILE DROPDOWN */}
          <div className="relative">
            <div
              className="flex items-center gap-1 cursor-pointer"
              onClick={() => setDropdownOpen(!dropdownOpen)}
            >
              <FaUser className="text-gray-700 text-lg" />
              <span>Tim</span>

              {/* ROTATING ARROW */}
              <FaChevronDown
                className={`text-xs transition-transform duration-300 ${dropdownOpen ? "rotate-180" : "rotate-0"
                  }`}
              />
            </div>


            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-40 bg-gray-100 shadow-md rounded p-2 text-sm">
                <p className="px-3 py-2 hover:bg-white cursor-pointer">My Profile</p>
                <p className="px-3 py-2 hover:bg-white cursor-pointer">Orders</p>
                <p className="px-3 py-2 hover:bg-white cursor-pointer">Logout</p>
              </div>
            )}
          </div>

          <div className="h-5 w-px bg-gray-300"></div>

          {/* WISHLIST */}
          <div
            className="flex items-center gap-1 cursor-pointer relative"
            onClick={openWishlist}
          >
            <FaHeart className="text-red-500 text-lg" />
            <span>Wishlist</span>

            {wishlist.length > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs px-2 rounded-full">
                {wishlist.length}
              </span>
            )}
          </div>

          <div className="h-5 w-px bg-gray-300"></div>

          {/* CART */}
          <div className="flex items-center gap-1 cursor-pointer relative" onClick={openCart}>
            <FaShoppingCart className="text-gray-800 text-lg" />
            <span>Cart</span>
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-3 bg-orange-500 text-white text-xs px-2 rounded-full">
                {cart.reduce((a, b) => a + b.qty, 0)}
              </span>
            )}
          </div>

        </div>

      </div>

      {/* MOBILE SEARCH BAR BELOW HEADER */}
      {mobileSearchOpen && (
        <div className="md:hidden bg-white px-4 py-3 shadow-inner">
          <div className="flex items-center">
            <input
              type="text"
              placeholder="Search..."
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              className="w-full border border-gray-300 px-4 py-2 rounded-l-xl focus:outline-none"
            />
            <button
              onClick={handleSearch}
              className="bg-orange-500 h-10 px-4 py-2 rounded-r-xl"
            >
              <FaSearch className="text-white text-lg" />
            </button>
          </div>
        </div>
      )}

      {/* MOBILE MENU */}
      {mobileMenu && (
        <div className="md:hidden bg-white px-4 pb-4">
          <div className="flex items-center gap-2 py-3 border-b">
            <FaHeart className="text-red-500" />
            Wishlist ({wishlist.length})
          </div>

          <div
            className="flex items-center gap-2 py-3 border-b"
            onClick={openCart}
          >
            <FaShoppingCart />
            Cart ({cart.reduce((a, b) => a + b.qty, 0)})
          </div>

          <p className="py-3">My Profile</p>
          <p className="py-3">Orders</p>
          <p className="py-3">Logout</p>
        </div>
      )}

    </header>
  );
}
