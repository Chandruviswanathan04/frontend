import { useEffect, useState } from "react";
import Slider from "react-slick";
import { getAllCategories, getAllSubcategoriesByCategory } from "../api/category.api";
import { getSubcategoriesByCategory } from "../api/category.api";
import SubcategoryGrid from "../components/category/SubcategoryGrid";
import SubcategorySlider from "../components/category/SubcategorySlider";
import CartTest from "../components/cart/CartTest";


import hero1 from "../assets/10132294.jpg";
import hero2 from "../assets/10132322.jpg";
import hero3 from "../assets/10135204.jpg";
import Loader from "../components/loader/Loader";

const Home = () => {
  const [subcategories, setSubcategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const fetchAllSubcategories = async () => {
      try {
              setLoading(true);

       
          const subs = await getAllSubcategoriesByCategory();
          
        
          setSubcategories(subs);
        
      } catch {
        setSubcategories([]);
      }finally{
              if (mounted) setLoading(false);

      }
    };

    fetchAllSubcategories();

    return () => {
      mounted = false;
    };
  }, []);

  const heroSettings = {
    dots: true,
    infinite: true,
    speed: 900,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4500,
    arrows: false,
  };

  const heroSlides = [
    {
      image: hero1,
    },
    {
      image: hero2,
    },
    {
      image: hero3,
    },
  ];


  if (loading) return <Loader />;


  return (
    
    <div className="bg-white">
      {/* ================= HERO SECTION ================= */}
      <section className="relative w-full h-[70vh] overflow-hidden">
        <Slider {...heroSettings} className="h-full">
          {heroSlides.map((slide, i) => (
            <div key={i}>
              <div
                className="relative h-[70vh] w-full bg-cover bg-center flex items-center"
                style={{ backgroundImage: `url(${slide.image})` }}
              >
                {/* OVERLAY */}
                <div className="absolute inset-0 bg-black/40"></div>

                {/* CONTENT */}
                <div className="relative z-10 max-w-7xl mx-auto px-6">
                  <div className="max-w-xl text-white">
                    <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
                      {slide.title}
                    </h1>
                    <p className="text-lg md:text-xl text-gray-200">
                      {slide.subtitle}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </section>

      {/* ================= SUBCATEGORY SECTION ================= */}
      <section className="bg-gray-50">
        
        <SubcategorySlider subcategories={subcategories} />
      </section>

      {/* ================= TRUST STRIP ================= */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
          <div>
            <h3 className="text-lg font-semibold mb-2">Farm Fresh Products</h3>
            <p className="text-gray-600">
              Directly sourced from trusted farmers and vendors.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-2">100% Quality Assured</h3>
            <p className="text-gray-600">
              Every product is carefully inspected for quality.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-2">Fast & Safe Delivery</h3>
            <p className="text-gray-600">Reliable delivery at your doorstep.</p>
          </div>
        </div>
      </section>
    </div>
  );
};



export default Home;
