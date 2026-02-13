import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

/* ===========================
   SAFE LOCAL STORAGE HELPERS
=========================== */
const loadCart = () => {
  try {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  } catch (err) {
    console.error("Failed to load cart:", err);
    return [];
  }
};

export const CartProvider = ({ children }) => {
  /* ===========================
     STATE
  =========================== */
  const [cart, setCart] = useState(loadCart);

  /* ===========================
     PERSIST CART
  =========================== */
  useEffect(() => {
    try {
      localStorage.setItem("cart", JSON.stringify(cart));
    } catch (err) {
      console.error("Failed to save cart:", err);
    }
  }, [cart]);

  /* ===========================
     ADD TO CART
  =========================== */
  const addToCart = (product, qty = 1) => {
    if (!product || !product.id) return;

    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);

      if (existing) {
        return prev.map((i) =>
          i.id === product.id
            ? { ...i, qty: i.qty + qty }
            : i
        );
      }

      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          price: Number(product.price) || 0,
          image:
            product.images?.[0]?.url ||
            "https://via.placeholder.com/150",
          qty,
        },
      ];
    });
  };

  /* ===========================
     REMOVE ITEM
  =========================== */
  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  };

  /* ===========================
     UPDATE QUANTITY
  =========================== */
  const updateQty = (id, qty) => {
    if (qty <= 0) {
      removeFromCart(id);
      return;
    }

    setCart((prev) =>
      prev.map((i) =>
        i.id === id ? { ...i, qty } : i
      )
    );
  };

  /* ===========================
     CLEAR CART (CHECKOUT)
  =========================== */
  const clearCart = () => {
    setCart([]);
  };

  /* ===========================
     CONTEXT VALUE
  =========================== */
  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQty,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

/* ===========================
   CUSTOM HOOK
=========================== */
export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used inside CartProvider");
  }
  return ctx;
};
