import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getProductsBySubcategory } from "../api/product.api";
import Breadcrumb from "../components/common/Breadcrumb";
import {
  Squares2X2Icon,
  SquaresPlusIcon,
} from "@heroicons/react/24/outline";
import Loader from "../components/loader/Loader";

const SubcategoryPage = () => {
  const { subcategoryId, categoryId } = useParams();

  const [products, setProducts] = useState([]);
  const [cols, setCols] = useState(4);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    getProductsBySubcategory(subcategoryId)
      .then((data) => {
        if (Array.isArray(data)) setProducts(data);
        else setProducts([]);
      })
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, [subcategoryId]);

  // ✅ GET NAMES FOR BREADCRUMB
  const categoryName = products[0]?.category_name;
  const subcategoryName = products[0]?.subcategory_name;

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      {/* ✅ BREADCRUMB */}
      <Breadcrumb
        items={[
          categoryName && {
            label: categoryName,
            to: `/category/${categoryId}`,
          },
          subcategoryName && { label: subcategoryName },
        ].filter(Boolean)}
      />

      {/* HEADER */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-semibold text-gray-800">
          {subcategoryName || "Products"}
        </h1>

        {/* GRID TOGGLE */}
        <div className="flex gap-2">
          <button
            onClick={() => setCols(4)}
            className={`p-2 rounded border cursor-pointer ${
              cols === 4
                ? "bg-green-600 text-white"
                : "text-gray-600 hover:bg-gray-100"
            }`}
            title="4 columns"
          >
            <SquaresPlusIcon className="w-6 h-6" />
          </button>
          <button
            onClick={() => setCols(2)}
            className={`p-2 rounded border cursor-pointer ${
              cols === 2
                ? "bg-green-600 text-white"
                : "text-gray-600 hover:bg-gray-100"
            }`}
            title="2 columns"
          >
            <Squares2X2Icon className="w-5 h-5" />
          </button>

          <button
            onClick={() => setCols(3)}
            className={`p-2 rounded border cursor-pointer ${
              cols === 3
                ? "bg-green-600 text-white"
                : "text-gray-600 hover:bg-gray-100"
            }`}
            title="3 columns"
          >
            <SquaresPlusIcon className="w-5 h-5" />
          </button>

          
        </div>
      </div>

      {/* LOADING */}
      {loading && <p className="text-gray-500"><Loader /></p>}

      {/* EMPTY */}
      {!loading && products.length === 0 && (
        <p className="text-gray-500">No products found.</p>
      )}

      {/* PRODUCT GRID */}
      {!loading && products.length > 0 && (
        <div
          className={`grid gap-6 ${
            cols === 2
              ? "grid-cols-2"
              : cols === 3
              ? "grid-cols-2 md:grid-cols-3"
              : "grid-cols-2 md:grid-cols-4"
          }`}
        >
          {products.map((p) => (
            <Link
              key={p.id}
              to={`/category/${categoryId}/subcategory/${subcategoryId}/product/${p.id}`}
              className="
                bg-white rounded-xl shadow-sm
                hover:shadow-lg transition
                overflow-hidden
              "
            >
              <div className="h-52 bg-gray-100">
                <img
                  src={p.images?.[0]?.url}
                  alt={p.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-4">
                <h3 className="font-medium text-gray-800 mb-1">
                  {p.name}
                </h3>
                <p className="text-green-600 font-semibold">
                  ₹{p.price}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default SubcategoryPage;
