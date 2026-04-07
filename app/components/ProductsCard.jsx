import Link from "next/link";

export default function ProductsCard({ product }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 flex flex-col items-center hover:shadow-xl hover:-translate-y-1 transition-all duration-200">
      <img
        src={product.image}
        alt={product.title}
        width={200}
        height={200}
        className="object-contain mb-4 w-40 h-40"
      />

      <span className="text-xs text-blue-500 font-medium uppercase tracking-wide mb-1 self-start">
        {product.category}
      </span>

      <h2 className="text-sm font-bold mb-2 text-black line-clamp-2 self-start">
        {product.title}
      </h2>

      <p className="text-gray-700 text-lg font-semibold self-start">
        ${product.price}
      </p>

      <p className="text-black self-start">⭐ {product.rating?.rate}</p>
      <p className="text-black self-start text-sm">
        {product.rating?.count} reviews
      </p>

      <Link
        href={`/${product.id}`}
        className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-colors w-full text-center"
      >
        View Details
      </Link>
    </div>
  );
}
