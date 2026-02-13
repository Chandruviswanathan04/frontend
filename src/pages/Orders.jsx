import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { Spin } from "antd";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .post("http://localhost:5000/product/orders/user", { user_id: 1 })
      .then((res) => setOrders(res.data.orders || []))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="p-20 text-center"><Spin /></div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-semibold mb-8">My Orders</h1>

      {orders.map((order) => (
        <div
          key={order.id}
          className="bg-white p-6 rounded-xl shadow-sm mb-4 flex justify-between items-center"
        >
          <div>
            <p className="font-medium">Order #{order.id}</p>
            <p className="text-sm text-gray-500">
              {new Date(order.created_at).toLocaleDateString()}
            </p>
            <p className="text-green-600 font-semibold">
              ₹{order.total}
            </p>
          </div>

          <Link
            to={`/orders/${order.id}`}
            className="text-green-600 font-medium"
          >
            View Details →
          </Link>
        </div>
      ))}
    </div>
  );
};

export default Orders;
