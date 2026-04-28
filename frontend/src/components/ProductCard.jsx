import React from 'react';
import { Link } from 'react-router-dom';

// Use Vite's glob import to bundle all local images
const localImages = import.meta.glob('../assets/images/*.{png,jpg,jpeg,webp,avif}', { eager: true });

const ProductCard = ({ product }) => {
  // Helper function to resolve dynamic image paths
  const resolveImageSrc = (imagePath) => {
    if (!imagePath) return 'https://via.placeholder.com/300x400?text=No+Image';
    if (imagePath.startsWith('http')) return imagePath;
    if (imagePath.startsWith('/uploads')) return `http://localhost:5000${imagePath}`;

    // The database path might be "images/8.jpg", just extract the pure filename
    const filename = imagePath.split('/').pop();
    
    // Find matching resolved URL from glob imports
    for (const path in localImages) {
      if (path.endsWith(`/${filename}`)) {
        return localImages[path].default;
      }
    }
    
    // Fallback if not found in local assets
    return `/${imagePath}`;
  };

  const imageSrc = resolveImageSrc(product.image);

  return (
    <Link to={`/product/${product.id}`} className="block h-full no-underline">
      <div className="bg-white rounded-xl md:rounded-2xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full flex flex-col w-full">
        
        {/* Product Image */}
        <div className="w-full h-40 sm:h-52 md:h-64 bg-gray-50 p-2 md:p-4 flex items-center justify-center relative">
          <img 
            src={imageSrc} 
            alt={product.name} 
            className="w-full h-full object-contain mix-blend-multiply"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/300x400?text=No+Image';
            }}
          />
        </div>

        {/* Product Info */}
        <div className="p-3 md:p-5 flex-grow flex flex-col text-center">
          <div className="mb-2">
            <span className="text-[10px] md:text-xs font-normal tracking-wider text-blue-600 uppercase bg-blue-50 px-2 py-0.5 md:py-1 rounded-full">
              {product.subcategory || product.category || 'General'}
            </span>
          </div>

          <h3 className="text-sm sm:text-base md:text-lg font-medium text-gray-900 line-clamp-2 md:mb-2 flex-grow">
            {product.name}
          </h3>

          <div className="mt-2 md:mt-auto">
            <p className="text-sm sm:text-base md:text-xl font-medium text-gray-900 mb-2 md:mb-4">
              <span className="text-[10px] md:text-sm font-normal text-gray-500 relative top-0.1 mr-0.5">
                LKR
              </span>
              {Number(product.price).toLocaleString()}
            </p>

            {(product.ram || product.storage) && (
              <div className="flex items-center justify-center gap-2 text-xs text-gray-500 border-t border-gray-100 pt-3">
                {product.ram && (
                  <span className="flex items-center gap-1 whitespace-nowrap">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"></path>
                    </svg>
                    {product.ram}
                  </span>
                )}
                {product.ram && product.storage && (
                  <span className="text-gray-300">|</span>
                )}
                {product.storage && (
                  <span className="flex items-center gap-1 whitespace-nowrap">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"></path>
                    </svg>
                    {product.storage}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
