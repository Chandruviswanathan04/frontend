import { Link } from "react-router-dom";

const SubcategoryGrid = ({ subcategories, categoryId }) => {
  if (!Array.isArray(subcategories) || subcategories.length === 0) {
    return (
      <p className="text-center text-gray-500 py-16">
        No subcategories available
      </p>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      {/* TITLE */}
      <div className="text-center mb-14">
        <h2 className="text-3xl font-semibold text-gray-800">
          Browse by Subcategory
        </h2>
        <p className="mt-2 text-gray-600">
          Choose the type of products you are looking for
        </p>
      </div>

      {/* GRID */}
      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-12">
        {subcategories.map((sub) => {
          const imageUrl =
            sub.image && sub.image.startsWith("http")
              ? sub.image
              : "https://via.placeholder.com/300";

          return (
            <Link
              key={sub.id}
              to={`/category/${categoryId}/subcategory/${sub.id}`}
              className="
                group bg-white rounded-2xl p-6
                shadow-sm hover:shadow-xl
                transition duration-300
                flex flex-col items-center text-center
              "
            >
              {/* IMAGE */}
              <div className="w-36 h-36 rounded-xl overflow-hidden bg-gray-100 mb-5">
                <img
                  src={imageUrl}
                  alt={sub.name}
                  className="
                    w-full h-full object-cover
                    group-hover:scale-110
                    transition duration-500
                  "
                />
              </div>

              {/* NAME */}
              <h3 className="text-base font-medium text-gray-800 group-hover:text-green-700 transition">
                {sub.name}
              </h3>
            </Link>
          );
        })}
      </div>
    </section>
  );
};

export default SubcategoryGrid;
