import { XMarkIcon, ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";

const ImageLightbox = ({ images, activeIndex, onClose, onChange }) => {
  if (activeIndex === null) return null;

  const prev = () =>
    onChange((activeIndex - 1 + images.length) % images.length);

  const next = () =>
    onChange((activeIndex + 1) % images.length);

  return (
    <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center">
      {/* CLOSE */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 text-white hover:opacity-80"
      >
        <XMarkIcon className="w-8 h-8" />
      </button>

      {/* LEFT */}
      <button
        onClick={prev}
        className="absolute left-6 text-white hover:opacity-80"
      >
        <ChevronLeftIcon className="w-10 h-10" />
      </button>

      {/* IMAGE */}
      <img
        src={images[activeIndex].url}
        alt=""
        className="max-h-[90vh] max-w-[90vw] object-contain"
      />

      {/* RIGHT */}
      <button
        onClick={next}
        className="absolute right-6 text-white hover:opacity-80"
      >
        <ChevronRightIcon className="w-10 h-10" />
      </button>
    </div>
  );
};

export default ImageLightbox;
