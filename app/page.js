"use client";

import Image from "next/image";
import Link from "next/link";
import { use, useEffect, useState } from "react";

export default function Home() {
  const fetchProducts = async () => {
    const res = await fetch("https://fakestoreapi.com/productsapi/products");
    const data = await res.json();
    console.log(data);
  };

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const res = await fetch("https://fakestoreapi.com/products");
        const data = await res.json();
        setProducts(data);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);
  console.log(products);

  return (
    <div className=" flex flex-col items-center bg-white min-h-screen py-2">
      <div className="flex flex-row h-10 w-full justify-around">
        <h1 className="text-3xl font-bold text-blue-700">Umenie</h1>

        <div className="flex flex-row gap-2">
          <input
            type="text"
            placeholder="Search..."
            className="border border-gray-300 rounded-md px-4 py-2 mt-4"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button
            onClick={fetchProducts}
            className="bg-blue-500 text-white px-4 py-2 rounded-md ml-2 mt-4 flex items-center text-blue-700"
          >
            search
          </button>
        </div>
      </div>
      <div>
        {/* "baraa" */}

        <div className="text-white">
          {loading ? (
            <p>Loading...</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="bg-white rounded-lg shadow-md p-4 flex flex-col items-center"
                >
                  <img
                    src={product.image}
                    alt={product.title}
                    width={200}
                    height={200}
                    className="object-contain mb-4 w-50 h-70"
                  />
                  <h2 className="text-lg font-bold mb-2 text-black">
                    {product.title}
                  </h2>
                  <p className="text-gray-700 text-lg">${product.price}</p>
                  <p className="text-black">⭐️{product.rating?.rate}</p>
                  <p></p>
                  <p className="text-black">{product.rating?.count} reviews</p>
                  <Link
                    href={`/${product.id}`}
                    className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-md"
                  >
                    View Details
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
