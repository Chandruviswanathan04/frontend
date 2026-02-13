import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { message } from "antd";
import Loader from "../components/loader/Loader";
import { API_BASE_URL } from "../configs/apiConfig";

const OrderDetails = () => {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.post(
      `${API_BASE_URL}/orders/user`,
 {
        order_id: orderId,
      })
      .then((res) => {
        setOrder(res.data.order);
        setItems(res.data.items);
      })
      .catch(() => message.error("Failed to load order details"))
      .finally(() => setLoading(false));
  }, [orderId]);

  if (loading) return <p className="p-10"><Loader/></p>;

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-semibold mb-6 ">
        Order #{order.id}
      </h1>

      <div className="space-y-4">
        {items.map((item, i) => (
          <div
            key={i}
            className="flex gap-4 items-center bg-white p-4 rounded-xl shadow-sm"
          >
            <img
              src={`https://grocery.skyraantech.com/backend/uploads/${item.image_url}`}
              className="w-20 h-20 object-cover rounded"
            />

            <div className="flex-1">
              <h3 className="font-medium">{item.name}</h3>
              <p className="text-sm text-gray-600">
                Qty: {item.quantity}
              </p>
            </div>

            <p className="font-semibold text-green-600">
              ₹{item.price * item.quantity}
            </p>
          </div>
        ))}
      </div>

      <div className="text-right mt-6 text-xl font-bold">
        Total: ₹{order.total}
      </div>
    </div>
  );
};

export default OrderDetails;
