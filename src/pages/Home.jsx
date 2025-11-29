import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import Slider from "../components/Slider";
import { FiMail } from "react-icons/fi";


export default function Home({ searchText }) {
  const [allProducts, setAllProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);


  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setAllProducts(data);
        setFiltered(data);
      });
  }, []);


  useEffect(() => {
    if (!searchText) {
      setFiltered(allProducts);
      return;
    }

    const search = searchText.toLowerCase();
    const results = allProducts.filter((p) =>
      p.title.toLowerCase().includes(search)
    );

    setFiltered(results);
  }, [searchText, allProducts]);

  return (
    <>
      {/* HERO SLIDER */}
      <Slider />

      {/* HEADING */}
      <h2 className="text-2xl font-bold mt-8 mb-4 px-4">
        Special Products For You
      </h2>

      {/* PRODUCT GRID */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-4 pb-10">
        {filtered.length > 0 ? (
          filtered.map((p) => <ProductCard key={p.id} product={p} />)
        ) : (
          <p className="col-span-full text-center text-gray-500 text-lg">
            No products found
          </p>
        )}
      </div>

      {/* NEWSLATTER SECTION */}
      <div className="max-w-7xl mx-auto px-4 mt-12">
        <div
          className="rounded-2xl p-10 md:p-14 bg-cover bg-center relative overflow-hidden"
          style={{ backgroundImage: "url('/public/newslatter.jpg')" }}
        >

          <div className="relative z-10 w-full md:w-1/2">
            <h2 className="text-2xl md:text-3xl font-semibold text-white mb-6">
              Join Our Newsletter
            </h2>

            {/* INPUT + BUTTON */}
            <div className="flex items-center bg-white rounded-lg overflow-hidden w-full md:w-96 shadow">

              {/* ICON */}
              <div className="px-4 flex items-center">
                <FiMail className="text-[#4da6b3] text-xl opacity-80" />
              </div>

              {/* INPUT */}
              <input
                type="email"
                placeholder="Enter Your Email"
                className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-gray-700 placeholder-[#8ea3b8] outline-none text-sm sm:text-base"
              />


              {/* BUTTON */}
              <button
                className="bg-[#f9a825] px-6 py-3 text-white font-semibold flex items-center justify-center rounded-r-lg whitespace-nowrap"
              >
                Subscribe <span className="ml-1">→</span>
              </button>

            </div>
          </div>

        </div>
      </div>


    </>
  );
}
