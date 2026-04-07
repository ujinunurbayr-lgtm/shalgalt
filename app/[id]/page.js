"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { use } from "react";
export default function ProductPage({ params }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const res = await fetch(`https://fakestoreapi.com/products/${id}`);
        const data = await res.json();
        setProduct(data);
      } catch (error) {
        console.error("Error fetching product:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (!product) {
    return <p>Product not found.</p>;
  }

  return (
    <div className="flex justify-center items-center w-screen h-screen bg-white">
      <Link
        href="/"
        className="absolute top-4 left-4 bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-colors"
      >
        Back to Home
      </Link>
      <div className="flex flex-row items-center gap-10 justify-center w-500 h-400 bg-gray-100 rounded-lg shadow-md p-6 border border-gray-300">
        <img
          alt={product.title}
          src={product.image}
          className="object-contain w-100 h-100"
        />

        <div className="flex flex-col w-200 h-100 gap-10">
          <h1 className="text-2xl font-bold  text-blue-700">{product.title}</h1>
          <p className="text-gray-700">{product.category}</p>
          <p className="text-gray-700 mb-4">{product.description}</p>
          <p className="text-xl font-semibold mb-4 text-blue-500">
            ${product.price}
          </p>
          <p className="text-gray-700">
            Rating: {product.rating?.rate} ({product.rating?.count} reviews)
          </p>
        </div>
      </div>
    </div>
  );
}
