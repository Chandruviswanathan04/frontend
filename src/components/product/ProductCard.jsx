import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
  return (
    <div className="border rounded p-4 shadow">
      <img
        src={product.images?.[0]}
        alt={product.name}
        className="h-40 w-full object-cover"
      />
      <h3 className="font-semibold mt-2">{product.name}</h3>
      <p className="text-sm text-gray-600">₹{product.price}</p>

      <Link
        to={`/products/${product.id}`}
        className="block mt-2 text-blue-600"
      >
        View Details
      </Link>
    </div>
  );
};

export default ProductCard;
