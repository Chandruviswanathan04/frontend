import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { message } from "antd";

const Cart = () => {
  const { cart, removeFromCart, updateQty } = useCart();
  
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl font-semibold mb-4">Your cart is empty</h2>
        <Link to="/" className="bg-green-600 text-white px-6 py-3 rounded-lg">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-semibold mb-8">Shopping Cart</h1>

      {cart.map((item) => (
        <div
          key={item.id}
          className="flex items-center gap-6 bg-white p-5 rounded-xl shadow-sm mb-4"
        >
          <img
            src={item.image}
            className="w-24 h-24 object-cover rounded-lg border"
          />

          <div className="flex-1">
            <h3 className="font-medium">{item.name}</h3>
            <p className="text-green-600 font-semibold">₹{item.price}</p>

            <button
              onClick={() => {
                removeFromCart(item.id);
                message.success("Item removed from cart");
              }}
              className="text-sm text-red-500 mt-2"
            >
              Remove
            </button>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                if (item.qty === 1) {
                  message.warning("Minimum quantity is 1");
                  return;
                }
                updateQty(item.id, item.qty - 1);
              }}
            >
              −
            </button>

            <span>{item.qty}</span>

            <button
              onClick={() => {
                updateQty(item.id, item.qty + 1);
                message.success("Quantity updated");
              }}
            >
              +
            </button>
          </div>
        </div>
      ))}

      <div className="text-right mt-8">
        <h2 className="text-xl font-bold">Total: ₹{total}</h2>

        <Link
          to="/checkout"
          onClick={() => message.info("Proceeding to checkout")}
          className="inline-block mt-4 bg-green-600 text-white px-6 py-3 rounded-lg"
        >
          Checkout
        </Link>
      </div>
    </div>
  );
};

export default Cart;
