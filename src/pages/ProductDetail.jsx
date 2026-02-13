import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../api/product.api";
import Breadcrumb from "../components/common/Breadcrumb";
import ImageLightbox from "../components/product/ImageLightbox";
import { useCart } from "../context/CartContext";
import { message } from "antd";

const FALLBACK_IMAGE = "https://via.placeholder.com/500";

const ProductDetail = () => {
  const { productId } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [tab, setTab] = useState("description");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProductById(productId).then((res) => {
      const data = res?.product || res;
      if (!data) return;

      setProduct(data);
      setActiveIndex(0);
      setLoading(false);
    });
  }, [productId]);

  const images = useMemo(() => {
    if (!product?.images) return [];
    return [...product.images].sort((a, b) => a.id - b.id);
  }, [product]);

  if (loading) return <p className="p-10">Loading...</p>;
  if (!product) return <p className="p-10">Product not found</p>;

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <Breadcrumb
        items={[
          {
            label: product.category_name,
            to: `/category/${product.category_id}`,
          },
          {
            label: product.subcategory_name,
            to: `/category/${product.category_id}/subcategory/${product.subcategory_id}`,
          },
          { label: product.name },
        ]}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-14 mt-8">
        {/* IMAGE AREA */}
        <div className="flex gap-4">
          {/* THUMBNAILS */}
          <div className="flex flex-col gap-3">
            {images.map((img, i) => (
              <button
                key={img.id}
                onClick={() => setActiveIndex(i)}
                className={`w-20 h-20 p-1 border rounded-lg ${
                  activeIndex === i
                    ? "border-green-600"
                    : "border-gray-300 hover:border-gray-500"
                }`}
              >
                <img
                  src={img.url}
                  className="w-full h-full object-cover rounded"
                />
              </button>
            ))}
          </div>

          {/* MAIN IMAGE */}
          <div
            onClick={() => setLightboxIndex(activeIndex)}
            className="w-[420px] h-[420px] border rounded-xl bg-white flex items-center justify-center cursor-zoom-in"
          >
            <img
              src={images[activeIndex]?.url || FALLBACK_IMAGE}
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        {/* PRODUCT INFO */}
        <div className="bg-white p-8 rounded-2xl shadow-sm">
          <h1 className="text-3xl font-semibold">{product.name}</h1>
          <p className="text-3xl font-bold text-green-600 mt-4">
            ₹{product.price}
          </p>

          <button
            onClick={() => {
              addToCart(product);
              message.success("Product added to cart");
            }}
            className="bg-green-600 text-white px-6 py-3 rounded-lg cursor-pointer"
          >
            Add to Cart
          </button>
        </div>
      </div>

      {/* TABS */}
      <div className="mt-20">
        <div className="flex gap-8 border-b">
          {["description"].map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`pb-3 ${
                tab === t
                  ? "border-b-2 border-green-600 text-green-600"
                  : "text-gray-500"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="mt-6">
          {tab === "description" && <p>{product.description}</p>}
          {tab === "info" && (
            <p>
              {product.category_name} / {product.subcategory_name}
            </p>
          )}
        </div>
      </div>

      {/* LIGHTBOX */}
      <ImageLightbox
        images={images}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChange={setLightboxIndex}
      />
    </div>
  );
};

export default ProductDetail;
