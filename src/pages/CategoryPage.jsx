import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getSubcategoriesByCategory } from "../api/category.api";

const CategoryPage = () => {
  const { categoryId } = useParams();
  const [subs, setSubs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    getSubcategoriesByCategory(categoryId)
      .then((data) => {
        if (mounted && Array.isArray(data)) {
          setSubs(data);
        }
      })
      .catch(() => setSubs([]))
      .finally(() => mounted && setLoading(false));

    return () => {
      mounted = false;
    };
  }, [categoryId]);

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* ===== CATEGORY HERO ===== */}
      <section className="bg-gradient-to-r from-orange-100 to-orange-50 py-14">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
            Explore Subcategories
          </h1>
          <p className="text-gray-600 mt-2 max-w-xl">
            Choose from a wide range of quality products tailored to your needs.
          </p>
        </div>
      </section>

      {/* ===== CONTENT ===== */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        {/* LOADING */}
        {loading && (
          <p className="text-gray-500">
            Loading subcategories...
          </p>
        )}

        {/* EMPTY */}
        {!loading && subs.length === 0 && (
          <p className="text-gray-500">
            No subcategories found.
          </p>
        )}

        {/* SUBCATEGORY GRID */}
        {!loading && subs.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-10">
            {subs.map((sub) => (
              <Link
                key={sub.id}
                to={`/category/${categoryId}/subcategory/${sub.id}`}
                className="
                  group relative rounded-2xl overflow-hidden
                  bg-white shadow-md hover:shadow-xl
                  transition duration-300
                "
              >
                {/* IMAGE */}
                <div className="h-44 overflow-hidden">
                  <img
                    src={
                      sub.image ||
                      "https://via.placeholder.com/400"
                    }
                    alt={sub.name}
                    className="
                      w-full h-full object-cover
                      group-hover:scale-110
                      transition duration-500
                    "
                  />
                </div>

                {/* GRADIENT OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent"></div>

                {/* TEXT */}
                <div className="absolute bottom-0 w-full p-4 text-center">
                  <h3 className="text-white font-semibold text-lg tracking-wide">
                    {sub.name}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default CategoryPage;
