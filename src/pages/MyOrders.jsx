import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";
import { message, Empty, Skeleton, Tag } from "antd";
import axios from "axios";
import {motion} from "framer-motion"
import { API_BASE_URL } from "../configs/apiConfig";

const MyOrders = () => {
  const { user, token } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user || !token) return;

    const fetchOrders = async () => {
      try {
        const res = await axios.post(
          `${API_BASE_URL}/orders/user`,
          { user_id: user.id },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setOrders(res.data.orders || []);
      } catch (error) {
        console.error(error);
        message.error("Failed to load orders");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user, token]);

  /* 🔒 Not logged in */
  if (!user) {
    return (
      <div className="min-h-[70vh] flex flex-col justify-center items-center text-center">
        <h2 className="text-2xl font-semibold mb-3">
          Please login to view your orders
        </h2>
        <Link to="/login" className="text-green-600 font-medium hover:underline">
          Login →
        </Link>
      </div>
    );
  }

  /* ⏳ Loading */
  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-6 py-12 space-y-6">
        {[1, 2, 3].map((i) => (
          <Skeleton
            key={i}
            active
            avatar={{ shape: "square", size: 64 }}
            paragraph={{ rows: 2 }}
          />
        ))}
      </div>
    );
  }

  /* 📭 Empty */
  if (orders.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col justify-center items-center text-center">
        <Empty description="No orders placed yet" />
        <Link
          to="/"
          className="mt-4 px-6 py-2 bg-green-600 text-white rounded-full hover:bg-green-700 transition"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Page Title */}
        <motion.h1
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold mb-10"
        >
          My Orders
        </motion.h1>

        {/* Orders List */}
        <div className="space-y-6">
          {orders.map((order, index) => (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.01 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="bg-white rounded-2xl border p-6 shadow-sm hover:shadow-xl transition"
            >
              <div className="flex gap-5 items-center">
                {/* 🖼 Product Image */}
                <div className="w-24 h-24 flex-shrink-0 overflow-hidden rounded-xl border">
                  {order.preview_image ? (
                    <motion.img
                      src={`https://grocery.skyraantech.com/backend/uploads/${order.preview_image}`}
                      alt="Product"
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.12 }}
                      transition={{ duration: 0.3 }}
                    />
                  ) : (
                    <div className="w-full h-full bg-gray-200" />
                  )}
                </div>

                {/* 📦 Order Info */}
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="text-lg font-semibold">
                        Order #{order.id}
                      </p>
                      <p className="text-sm text-gray-500">
                        Placed on{" "}
                        {new Date(order.created_at).toLocaleDateString()}
                      </p>
                    </div>

                    <Tag
                      className="font-medium px-3 py-1"
                      color={
                        order.current_status === "Delivered"
                          ? "green"
                          : order.current_status === "Cancelled"
                          ? "red"
                          : "gold"
                      }
                    >
                      {order.current_status}
                    </Tag>
                  </div>

                  <div className="flex justify-between items-center mt-4">
                    <span className="text-2xl font-bold text-green-600">
                      ₹{order.total}
                    </span>

                    {/* <Link
                      to={`/orders/${order.id}`}
                      className="text-sm font-medium text-green-700 hover:underline"
                    >
                      View Details →
                    </Link> */}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MyOrders;
