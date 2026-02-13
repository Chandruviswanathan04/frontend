import { useEffect, useState } from "react";
import { getAllCategories } from "../../api/category.api";

const CategoryMenu = () => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    getAllCategories().then(setCategories);
  }, []);

  return (
    <div className="mb-6 flex gap-4">
      {categories.map((cat) => (
        <span
          key={cat.id}
          className="px-4 py-2 bg-gray-200 rounded"
        >
          {cat.name}
        </span>
      ))}
    </div>
  );
};

export default CategoryMenu;
