import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  HomeIcon,
  Squares2X2Icon,
  ShoppingCartIcon,
} from "@heroicons/react/24/outline";
import {
  getAllCategories,
  getSubcategoriesByCategory,
} from "../../api/category.api";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";

const Header = () => {
  const [categories, setCategories] = useState([]);
  const [subMap, setSubMap] = useState({});
  const [open, setOpen] = useState(false);

  const { cart } = useCart();
  const { user, logout } = useAuth();

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  useEffect(() => {
    getAllCategories().then((cats) => {
      if (!Array.isArray(cats)) return;

      setCategories(cats);

      cats.forEach((cat) => {
        getSubcategoriesByCategory(cat.id).then((subs) => {
          setSubMap((prev) => ({
            ...prev,
            [cat.id]: subs || [],
          }));
        });
      });
    });
  }, []);
console.log(subMap)
  return (
    <header className="sticky top-0 z-50 bg-orange-50 border-b">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center h-16 gap-8">
          {/* LOGO */}
          <Link to="/" className="text-2xl font-bold text-gray-800">
            Ecommerce
          </Link>

          {/* NAV */}
          <nav className="flex items-center gap-8">
            {/* HOME */}
            <NavLink
              to="/"
              className={({ isActive }) =>
                `flex items-center gap-1 text-sm font-medium ${
                  isActive
                    ? "text-green-600"
                    : "text-gray-700 hover:text-green-700"
                }`
              }
            >
              <HomeIcon className="w-5 h-5" />
              Home
            </NavLink>

            {/* ALL CATEGORIES – HOVER */}
            <div
              className="relative"
              onMouseEnter={() => setOpen(true)}
              onMouseLeave={() => setOpen(false)}
            >
              <button className="flex items-center gap-1 text-sm font-medium text-gray-700 hover:text-green-700">
                <Squares2X2Icon className="w-5 h-5" />
                All Categories
              </button>

              {open && (
                <div
                  className="absolute left-0 top-full  w-[680px]
                  bg-white shadow-xl rounded-xl p-6
                  grid grid-cols-3 gap-6 z-50"
                >
                  {categories.map((cat) => (
                    Array.isArray(subMap[cat.id]) && subMap[cat.id]?.length > 0 &&  <div key={cat.id}>
                      <Link
                        to={`/category/${cat.id}`}
                        className="font-semibold text-gray-800 hover:text-green-600"
                      >
                        {cat.name}
                      </Link>

                      <ul className="mt-3 space-y-2">
                        {subMap[cat.id].map((sub) => (
                          <li key={sub.id}>
                            <Link
                              to={`/category/${cat.id}/subcategory/${sub.id}`}
                              className="text-sm text-gray-600 hover:text-green-600"
                            >
                              {sub.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* RIGHT SIDE */}
          
          <div className="ml-auto flex items-center gap-6">
             {user && (
              <>
                <span className="text-sm font-medium text-gray-700">
                  Hi, {user.name}
                </span>
              </>
            )}
            {user && (
              <Link
                to="/my-orders"
                className="text-sm font-medium text-gray-700 hover:text-green-700"
              >
                My Orders
              </Link>
            )}
 {user && (
            <Link to="/cart" className="relative">
              <ShoppingCartIcon className="w-6 h-6 text-gray-700 hover:text-green-700" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-green-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>
 )}
            {user ? (
              <>
                <button
                  onClick={logout}
                  className="text-sm font-medium text-red-600 hover:underline cursor-pointer"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-sm font-medium text-gray-700 hover:text-green-700"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="text-sm font-medium text-gray-700 hover:text-green-700"
                >
                  Register
                </Link>
              </>
            )}

            
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
