import { useState } from "react";
import Header from "./components/Header";
import CartModal from "./components/CartModal";
import WishlistModal from "./components/WishlistModal";
import Home from "./pages/Home";
import Footer from "./components/Footer";

export default function App() {
  const [open, setOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [searchText, setSearchText] = useState("");

  const handleSearch = (text) => setSearchText(text);

  return (
    <>
      <Header
        onSearch={handleSearch}
        openCart={() => setOpen(true)}
        openWishlist={() => setWishlistOpen(true)}
      />

      {open && <CartModal close={() => setOpen(false)} />}
      {wishlistOpen && <WishlistModal close={() => setWishlistOpen(false)} />}

      <Home searchText={searchText} />

      <Footer />
    </>
  );
}
