import Slider from "react-slick";
import { Link } from "react-router-dom";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/solid";
import { useState } from "react";
const PrevArrow = ({ onClick, disabled }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className={`
      absolute -left-6 top-1/2 -translate-y-1/2
      rounded-full p-2 z-20 transition
      cursor-pointer
      ${
        disabled
          ? "bg-gray-200 text-gray-400 cursor-not-allowed"
          : "shadow-lg bg-green-600 text-white"
      }
    `}
  >
    <ChevronLeftIcon className="w-6 h-6" />
  </button>
);

const NextArrow = ({ onClick, disabled }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className={`
      absolute -right-6 top-1/2 -translate-y-1/2
      rounded-full p-2 z-20 transition
      cursor-pointer
      ${
        disabled
          ? "bg-gray-200 text-gray-400 cursor-not-allowed"
          : "shadow-lg bg-green-600 text-white"
      }
    `}
  >
    <ChevronRightIcon className="w-6 h-6" />
  </button>
);


const SubcategorySlider = ({ subcategories }) => {
   const [currentSlide, setCurrentSlide] = useState(0);

  const slidesToShow = 4; // default desktop

  const lastSlideIndex =
    subcategories.length - slidesToShow;
  if (!Array.isArray(subcategories) || subcategories.length === 0) {
    return (
      <div className="text-center py-20 text-gray-500">
        No products available
      </div>
    );
  }

const settings = {
  dots: false,
  infinite: false,
  speed: 600,
  slidesToShow: slidesToShow,
  slidesToScroll: slidesToShow,
  arrows: true,

  beforeChange: (_, next) => setCurrentSlide(next),

  prevArrow: (
    <PrevArrow disabled={currentSlide === 0} />
  ),
  nextArrow: (
    <NextArrow disabled={currentSlide >= lastSlideIndex} />
  ),

  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 3,
      },
    },
    {
      breakpoint: 640,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 2,
      },
    },
  ],
};


  return (
<section className="max-w-7xl mx-auto px-6 py-6 relative overflow-visible">
      {/* TITLE */}
      <div className="text-center mb-12">
        <h2 className="text-3xl font-semibold text-gray-800">
          Our Products
        </h2>
        <p className="mt-2 text-gray-600">
          Explore our organic range
        </p>
      </div>

      {/* SLIDER */}
      <Slider {...settings}>
        {subcategories.map((sub) => (
          <div key={sub.id} className="px-3">
            <Link
              to={`/category/${sub.category_id}/subcategory/${sub.id}`}
              className="
                block bg-white rounded-xl p-5
                shadow-sm hover:shadow-xl
                transition text-center
              "
            >
              <div className="w-full h-40 mb-4 overflow-hidden rounded-xl bg-gray-100">
                <img
                  src={sub.image}
                  alt={sub.name}
                  className="
                    w-full h-full object-cover
                    hover:scale-110 transition duration-500
                  "
                />
              </div>

              <h3 className="text-base font-medium text-gray-800 hover:text-green-700">
                {sub.name}
              </h3>
            </Link>
          </div>
        ))}
      </Slider>
    </section>
  );
};

export default SubcategorySlider;
