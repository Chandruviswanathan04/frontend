import { useCart } from "../../context/CartContext";

const CartTest = () => {
  const { cart, addToCart } = useCart();

  console.log("CART STATE:", cart);

  return (
    <div className="p-4">
      <button
        onClick={() =>
          addToCart({
            id: 1,
            name: "Test Product",
            price: 100,
            images: [{ url: "https://via.placeholder.com/150" }],
          })
        }
        className="px-4 py-2 bg-green-600 text-white rounded"
      >
        Add Test Product
      </button>
    </div>
  );
};

export default CartTest;
