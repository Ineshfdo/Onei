import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../../lib/axios';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import ProductCard from '../../components/ProductCard';
import { Search } from 'lucide-react';

const CategoryPage = () => {
  const { categoryName } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedSubcategory, setSelectedSubcategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setSelectedSubcategory('All'); // Reset subcategory filter when category changes
      setSearchQuery(''); // Reset search when category changes
      try {
        const res = await api.get(`/products/category/${categoryName}`);
        if (res.data.success) {
          setProducts(res.data.data);
        }
      } catch (error) {
        console.error("Error fetching category products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [categoryName]);

  const subcategories = ['All', ...new Set(products.map(p => p.subcategory).filter(Boolean))];

  const filteredProducts = products.filter(p => {
    const matchesSub = selectedSubcategory === 'All' || p.subcategory === selectedSubcategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSub && matchesSearch;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: '#fff' }}>
      <Header />
      
      <main className="flex-grow py-12 px-6 max-w-[1280px] mx-auto w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <h1 className="text-5xl md:text-7xl category-title text-gray-900 capitalize leading-none">
            {categoryName}
          </h1>

          {/* Category Search Bar */}
          <div className="relative w-full md:w-[350px]">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
              <Search size={18} />
            </div>
            <input
              type="text"
              placeholder={`Search in ${categoryName}...`}
              className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:ring-1 focus:ring-black focus:border-transparent transition-all outline-none text-gray-900 font-medium placeholder:text-gray-300"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
        
        {!loading && subcategories.length > 1 && (
          <div className="flex gap-3 flex-wrap mb-8">
            {subcategories.map(sub => (
              <button
                key={sub}
                onClick={() => setSelectedSubcategory(sub)}
                className={`px-5 py-2.5 rounded-full font-normal text-sm transition-all duration-300 ease-out border ${
                  selectedSubcategory === sub
                    ? 'bg-black text-white border-black shadow-md'
                    : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50 hover:border-gray-300'
                }`}
              >
                {sub}
              </button>
            ))}
          </div>
        )}
        
        {loading ? (
          <div style={{ textAlign: 'center', padding: '60px', color: '#6b7280' }}>Loading products...</div>
        ) : filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6 md:gap-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '60px', background: '#f9fafb', borderRadius: '16px', color: '#6b7280' }}>
            No products found for this subcategory.
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default CategoryPage;
