import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import {
  Form,
  Input,
  Button,
  message,
  Card,
  Radio,
} from "antd";
import axios from "axios";

import {
  getUserAddresses,
  deleteAddress,
} from "../api/address.api";

import AddressModal from "../components/common/AddressModal";
import { API_BASE_URL } from "../configs/apiConfig";

const Checkout = () => {
  const { cart, clearCart } = useCart();
  const {  token } = useAuth();
  const navigate = useNavigate();

  const [form] = Form.useForm();

  const [addresses, setAddresses] = useState([]);
  const [selectedAddressId, setSelectedAddressId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);

  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  /* =========================
     FETCH SAVED ADDRESSES
  ========================= */
  const fetchAddresses = async () => {
    try {
      const data = await getUserAddresses(token);
      setAddresses(data);
    } catch {
      message.error("Failed to load saved addresses");
    }
  };

  useEffect(() => {
    if (token) fetchAddresses();
  }, [token]);

  /* =========================
     SELECT ADDRESS → AUTOFILL
  ========================= */
  const handleSelectAddress = (addr) => {
    setSelectedAddressId(addr.id);

    form.setFieldsValue({
      address_line1: addr.address_line1,
      address_line2: addr.address_line2 || "",
      city: addr.city,
      state: addr.state,
      pincode: addr.pincode,
    });
  };

  /* =========================
     PLACE ORDER
  ========================= */
 const onFinish = async () => {
  if (!selectedAddressId) {
    message.error("Please select a delivery address");
    return;
  }

  try {
    setLoading(true);

    const payload = {
      address_id: selectedAddressId,
      items: cart.map((item) => ({
        product_id: item.id,
        quantity: item.qty,
        price: item.price,
      })),
      total,
    };

    await axios.post(
     `${API_BASE_URL}/orders`,
      payload,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    clearCart();
    navigate("/order-success");
  } catch {
    message.error("Failed to place order");
  } finally {
    setLoading(false);
  }
};


  /* =========================
     EMPTY CART
  ========================= */
  if (cart.length === 0) {
    return (
      <div className="max-w-5xl mx-auto px-6 py-20 text-center">
        <h2 className="text-2xl font-semibold">
          Your cart is empty
        </h2>
      </div>
    );
  }

  return (
    <>
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-3 gap-10">

        {/* ================= LEFT: ADDRESS FORM ================= */}
        <div className="lg:col-span-2 bg-white p-8 rounded-xl shadow-sm">
          <h2 className="text-2xl font-semibold mb-6">
            Delivery Details
          </h2>

          <Form layout="vertical" form={form} onFinish={onFinish}>
            <Form.Item
              name="address_line1"
              label="Address Line 1"
              rules={[{ required: true }]}
            >
              <Input />
            </Form.Item>

            <Form.Item name="address_line2" label="Address Line 2">
              <Input />
            </Form.Item>

            <div className="grid grid-cols-2 gap-4">
              <Form.Item
                name="city"
                label="City"
                rules={[{ required: true }]}
              >
                <Input />
              </Form.Item>

              <Form.Item
                name="state"
                label="State"
                rules={[{ required: true }]}
              >
                <Input />
              </Form.Item>
            </div>

            <Form.Item
              name="pincode"
              label="Pincode"
              rules={[{ required: true }]}
            >
              <Input />
            </Form.Item>

            <Button
              htmlType="submit"
              type="primary"
              size="large"
              block
              loading={loading}
              className="bg-green-600"
            >
              Place Order
            </Button>
          </Form>
        </div>

        {/* ================= RIGHT: SAVED ADDRESSES ================= */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold">
            Saved Addresses
          </h3>

          {addresses.map((addr) => (
            <Card
              key={addr.id}
              hoverable
              onClick={() => handleSelectAddress(addr)}
              className={`cursor-pointer border ${
                selectedAddressId === addr.id
                  ? "border-green-500"
                  : "border-gray-200"
              }`}
            >
              <Radio checked={selectedAddressId === addr.id}>
                <div className="text-sm">
                  <p className="font-medium">
                    {addr.address_line1}
                  </p>
                  <p className="text-gray-600">
                    {addr.city}, {addr.state} - {addr.pincode}
                  </p>

                  <div className="flex gap-3 mt-1">
                    <span
                      className="text-blue-600 text-xs cursor-pointer"
                      onClick={(e) => {
                        e.stopPropagation();
                        setEditingAddress(addr);
                        setIsModalOpen(true);
                      }}
                    >
                      Edit
                    </span>

                    <span
                      className="text-red-600 text-xs cursor-pointer"
                      onClick={async (e) => {
                        e.stopPropagation();
                        await deleteAddress(addr.id, token);
                        message.success("Address deleted");
                        fetchAddresses();
                      }}
                    >
                      Delete
                    </span>
                  </div>
                </div>
              </Radio>
            </Card>
          ))}

          {addresses.length < 3 && (
            <Button
              type="dashed"
              block
              onClick={() => {
                setEditingAddress(null);
                setIsModalOpen(true);
              }}
            >
              + Add New Address
            </Button>
          )}
        </div>
      </div>

      {/* ================= ADDRESS MODAL ================= */}
      <AddressModal
        open={isModalOpen}
        editingAddress={editingAddress}
        onClose={() => setIsModalOpen(false)}
        onSuccess={fetchAddresses}
        handleSelectAddress={handleSelectAddress}
      />
    </>
  );
};

export default Checkout;
