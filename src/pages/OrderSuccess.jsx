import { CheckCircleIcon } from "@heroicons/react/24/solid";
import { Link } from "react-router-dom";

const OrderSuccess = () => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-6">
      <div className="bg-white p-10 rounded-2xl shadow-md text-center max-w-md w-full">
        <CheckCircleIcon className="w-20 h-20 text-green-600 mx-auto mb-4" />

        <h1 className="text-2xl font-semibold mb-2">
          Order Placed Successfully!
        </h1>

        <p className="text-gray-600 mb-6">
          Thank you for shopping with us.  
          Your order will be delivered soon.
        </p>

        <div className="flex flex-col gap-4">
          <Link
            to="/"
            className="bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition"
          >
            Continue Shopping
          </Link>

          <Link
            to="/"
            className="text-sm text-gray-500 hover:underline"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;
