import { useRef, useState } from "react";

const LENS_SIZE = 120;
const ZOOM = 2.5;

const ProductImageZoom = ({ src }) => {
  const imgRef = useRef(null);
  const [active, setActive] = useState(false);
  const [lens, setLens] = useState({ x: 0, y: 0 });
  const [bgPos, setBgPos] = useState("50% 50%");

  const handleMouseMove = (e) => {
    const rect = imgRef.current.getBoundingClientRect();

    let x = e.clientX - rect.left - LENS_SIZE / 2;
    let y = e.clientY - rect.top - LENS_SIZE / 2;

    x = Math.max(0, Math.min(x, rect.width - LENS_SIZE));
    y = Math.max(0, Math.min(y, rect.height - LENS_SIZE));

    setLens({ x, y });

    const bgX = ((x + LENS_SIZE / 2) / rect.width) * 100;
    const bgY = ((y + LENS_SIZE / 2) / rect.height) * 100;

    setBgPos(`${bgX}% ${bgY}%`);
  };

  return (
    <div className="relative flex gap-6">
      {/* MAIN IMAGE */}
      <div
        ref={imgRef}
        onMouseEnter={(e) => {
          setActive(true);
          handleMouseMove(e); // 🔥 CRITICAL FIX
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setActive(false)}
        className="relative w-[420px] h-[420px] border rounded-xl bg-white overflow-hidden"
      >
        <img src={src} alt="product" className="w-full h-full object-contain" />

        {active && (
          <div
            className="absolute pointer-events-none border border-green-600 bg-green-200/30"
            style={{
              width: LENS_SIZE,
              height: LENS_SIZE,
              left: lens.x,
              top: lens.y,
            }}
          />
        )}
      </div>

      {/* ZOOM PREVIEW */}
      {active && (
        <div className="w-[420px] h-[420px] border rounded-xl bg-white shadow-lg overflow-hidden pointer-events-none">
          <div
            className="w-full h-full"
            style={{
              backgroundImage: `url(${src})`,
              backgroundRepeat: "no-repeat",
              backgroundSize: `${ZOOM * 100}%`,
              backgroundPosition: bgPos,
            }}
          />
        </div>
      )}
    </div>
  );
};

export default ProductImageZoom;
