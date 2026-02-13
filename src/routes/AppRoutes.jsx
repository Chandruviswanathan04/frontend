import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import CategoryPage from "../pages/CategoryPage";
import SubcategoryPage from "../pages/SubcategoryPage";
import ProductDetail from "../pages/ProductDetail";
import Cart from "../pages/Cart";
import Checkout from "../pages/Checkout";
import OrderSuccess from "../pages/OrderSuccess";
import OrderDetails from "../pages/OrderDetails";
import Orders from "../pages/Orders";
import Login from "../pages/Login";
import Register from "../pages/Register";
import ProtectedRoute from "../routes/ProtectedRoute";
import MyOrders from "../pages/MyOrders";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      {/* Category */}
      <Route path="/category/:categoryId" element={<CategoryPage />} />

      {/* Subcategory inside Category */}
      <Route
        path="/category/:categoryId/subcategory/:subcategoryId"
        element={<SubcategoryPage />}
      />

      {/* Product inside Subcategory */}
      <Route
        path="/category/:categoryId/subcategory/:subcategoryId/product/:productId"
        element={<ProductDetail />}
      />

      <Route path="/cart" element={<Cart />} />

      <Route
        path="/checkout"
        element={
          <ProtectedRoute>
            <Checkout />
          </ProtectedRoute>
        }
      />

      <Route path="/order-success" element={<OrderSuccess />} />

      {/* ORDER FLOW */}

      <Route path="/orders" element={<Orders />} />
      <Route path="/orders/:orderId" element={<OrderDetails />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
  path="/my-orders"
  element={
    <ProtectedRoute>
      <MyOrders/>
    </ProtectedRoute>
  }
/>
<Route path="/my-orders/:orderId" element={<OrderDetails />} />


    </Routes>
  );
};

export default AppRoutes;
