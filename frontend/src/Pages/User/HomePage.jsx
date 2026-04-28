import React, { useEffect, useState } from 'react'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import ContactUsForm from '../../components/ContactUsForm'
import HeroSlider from '../../components/HeroSlider'
import ProductCard from '../../components/ProductCard'
import api from '../../lib/axios'
import { ArrowRight, Star, Truck, ShieldCheck, Zap, ChevronLeft, ChevronRight } from 'lucide-react'
import toast from 'react-hot-toast'

// Asset imports
import androidVideo from '../../assets/videos/Android.mp4'
import djiVideo from '../../assets/videos/dji.mp4'
import ps5Video from '../../assets/videos/ps5.mp4'
import soundsVideo from '../../assets/videos/sounds.mp4'
import dysonImage from '../../assets/videos/dyson_banner_image.webp'

const CATEGORY_MEDIA = {
  'android': { type: 'video', src: androidVideo },
  'dji': { type: 'video', src: djiVideo },
  'drones': { type: 'video', src: djiVideo },
  'gadgets': { type: 'video', src: djiVideo },
  'ps5': { type: 'video', src: ps5Video },
  'gaming': { type: 'video', src: ps5Video },
  'audio': { type: 'video', src: soundsVideo },
  'sounds': { type: 'video', src: soundsVideo },
  'speakers': { type: 'video', src: soundsVideo },
  'accessories': { type: 'video', src: soundsVideo },
  'home': { type: 'image', src: dysonImage },
  'appliances': { type: 'image', src: dysonImage }
};

const CategorySection = ({ category }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedSubcategory, setSelectedSubcategory] = useState('All');
  const scrollRef = React.useRef(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await api.get(`/products/category/${category}`);
        if (res.data.success) {
          setProducts(res.data.data);
        }
      } catch (error) {
        console.error(`Error fetching products for ${category}:`, error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [category]);

  const subcategories = ['All', ...new Set(products.map(p => p.subcategory).filter(Boolean))];

  const filteredProducts = selectedSubcategory === 'All' 
    ? products 
    : products.filter(p => p.subcategory === selectedSubcategory);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  if (!loading && products.length === 0) return null;

  const getMediaForCategory = (catName) => {
    const lowerCat = catName.toLowerCase();
    for (const [key, value] of Object.entries(CATEGORY_MEDIA)) {
      if (lowerCat.includes(key)) return value;
    }
    return null;
  };

  const categoryMedia = getMediaForCategory(category);

  return (
    <section className="py-12 px-6 max-w-7xl mx-auto w-full overflow-hidden">
      <div className="mb-10">
        <h2 className="text-5xl md:text-7xl category-title text-gray-900 capitalize mb-6">{category}</h2>
        <div className="flex justify-between items-center gap-4">
          <div className="flex gap-2 sm:gap-3 flex-wrap">
            {subcategories.map(sub => (
              <button
                key={sub}
                onClick={() => setSelectedSubcategory(sub)}
                className={`px-4 sm:px-6 py-2 sm:py-3 rounded-full font-medium text-xs sm:text-sm transition-all duration-300 border ${
                  selectedSubcategory === sub
                    ? 'bg-black text-white border-black shadow-xl'
                    : 'bg-gray-100 text-gray-500 border-transparent hover:bg-gray-200 hover:text-gray-900'
                }`}
              >
                {sub}
              </button>
            ))}
          </div>
          <div className="flex gap-2 shrink-0">
            <button 
              onClick={() => scroll('left')}
              className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-full border border-gray-200 hover:bg-gray-50 transition-all shadow-sm active:scale-90"
            >
              <ChevronLeft size={20} className="sm:w-6 sm:h-6" />
            </button>
            <button 
              onClick={() => scroll('right')}
              className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-full border border-gray-200 hover:bg-gray-50 transition-all shadow-sm active:scale-90"
            >
              <ChevronRight size={20} className="sm:w-6 sm:h-6" />
            </button>
          </div>
        </div>
      </div>

      {categoryMedia && (
        <div className="mb-10 w-full aspect-video md:aspect-[21/9] rounded-2xl overflow-hidden shadow-2xl bg-black group relative">
          <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all z-10" />
          {categoryMedia.type === 'video' ? (
            <video
              src={categoryMedia.src}
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover"
            />
          ) : (
            <img
              src={categoryMedia.src}
              alt={category}
              className="w-full h-full object-cover"
            />
          )}
        </div>
      )}

      {loading ? (
        <div className="flex gap-6 overflow-hidden">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="min-w-[280px] h-[400px] bg-gray-100 rounded-2xl animate-pulse" />
          ))}
        </div>
      ) : (
        <div 
          ref={scrollRef}
          className="flex gap-4 sm:gap-6 md:gap-8 overflow-x-auto no-scrollbar pb-8 snap-x snap-mandatory"
        >
          {filteredProducts.map(product => (
            <div key={product.id} className="min-w-[85%] sm:min-w-[45%] md:min-w-[30%] lg:min-w-[24%] snap-center">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

const HomePage = () => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('payment') === 'success') {
      toast.success('Payment successful! Your order is confirmed.', { duration: 5000 });
      window.history.replaceState(null, '', window.location.pathname);
    }
  }, []);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await api.get('/products/categories');
        if (res.data.success) {
          setCategories(res.data.data);
        }
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };
    fetchCategories();
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />
      <HeroSlider />

      <main className="flex-grow">
        {categories.map(category => (
          <CategorySection key={category} category={category} />
        ))}
      </main>
      
      <ContactUsForm />
      <Footer />
    </div>
  )
}

export default HomePage
