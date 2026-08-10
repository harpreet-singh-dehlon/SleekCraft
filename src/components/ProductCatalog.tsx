import React, { useState } from 'react';
import { Search, Filter, Star, Eye, ShoppingBag, Shield, Check, Sparkles, SlidersHorizontal } from 'lucide-react';
import { Product } from '../types';

interface ProductCatalogProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, finish: string, layout: string) => void;
}

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  products,
  onSelectProduct,
  onAddToCart
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeFinishMap, setActiveFinishMap] = useState<Record<string, string>>({});

  const categories = [
    'All',
    'Modern Modular',
    'Handleless Minimal',
    'Classic Wood',
    'Smart Appliances',
    'Storage Systems'
  ];

  const filteredProducts = products.filter((prod) => {
    const matchesCategory = selectedCategory === 'All' || prod.category === selectedCategory;
    const matchesSearch = prod.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          prod.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          prod.materials.some(m => m.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const handleFinishChange = (productId: string, finishName: string) => {
    setActiveFinishMap(prev => ({ ...prev, [productId]: finishName }));
  };

  return (
    <section id="products" className="py-20 bg-slate-900 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="text-amber-400 font-semibold text-xs uppercase tracking-widest">Flagship Collections</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-1">Modular Kitchens & Smart Solutions</h2>
            <p className="text-slate-300 text-sm mt-2 max-w-xl">
              Explore custom handleless layouts, motorized pantry units, and Italian lacquer collections. Click any model to customize finishes and request a formal quote.
            </p>
          </div>

          {/* Search bar */}
          <div className="relative min-w-[280px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search kitchen model, wood finish..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 placeholder-slate-500 text-xs focus:outline-none focus:border-amber-500"
            />
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 border-b border-slate-800 scrollbar-none">
          <SlidersHorizontal className="w-4 h-4 text-amber-400 mr-2 flex-shrink-0" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-amber-500 text-slate-950 shadow-md font-bold'
                  : 'bg-slate-950 text-slate-300 hover:bg-slate-800 border border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => {
            const currentFinish = activeFinishMap[product.id] || product.finishes[0]?.name || '';
            const defaultLayout = product.layouts[0] || 'Island';

            return (
              <div
                key={product.id}
                className="group rounded-2xl bg-slate-950 border border-slate-800 hover:border-amber-500/40 transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-xl"
              >
                {/* Image Banner */}
                <div className="relative aspect-[4/3] bg-slate-900 overflow-hidden cursor-pointer" onClick={() => onSelectProduct(product)}>
                  <img
                    src={product.image}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-60" />

                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    {product.bestseller && (
                      <span className="bg-amber-500 text-slate-950 text-[10px] font-extrabold px-2.5 py-1 rounded-md uppercase tracking-wider">
                        Bestseller
                      </span>
                    )}
                    <span className="bg-slate-900/90 border border-slate-700 text-slate-200 text-[10px] font-semibold px-2 py-1 rounded-md backdrop-blur-md">
                      {product.category}
                    </span>
                  </div>

                  {/* Rating */}
                  <div className="absolute top-3 right-3 bg-slate-900/90 border border-slate-800 text-amber-400 text-xs px-2.5 py-1 rounded-lg flex items-center gap-1 font-bold backdrop-blur-md">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <span>{product.rating}</span>
                    <span className="text-slate-400 text-[10px]">({product.reviewsCount})</span>
                  </div>

                  {/* Quick View Hover overlay button */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-slate-950/40 backdrop-blur-[2px]">
                    <button
                      onClick={(e) => { e.stopPropagation(); onSelectProduct(product); }}
                      className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-xl flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition-all"
                    >
                      <Eye className="w-4 h-4" />
                      <span>Customize & View Specs</span>
                    </button>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  
                  <div>
                    <h3
                      onClick={() => onSelectProduct(product)}
                      className="text-lg font-bold text-white hover:text-amber-400 cursor-pointer transition-colors"
                    >
                      {product.name}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1 line-clamp-2">{product.tagline}</p>
                  </div>

                  {/* Finishes Color Selector Swatches */}
                  <div>
                    <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1.5">
                      <span>Available Finish:</span>
                      <span className="text-amber-300 font-medium">{currentFinish}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {product.finishes.map((f) => (
                        <button
                          key={f.name}
                          onClick={() => handleFinishChange(product.id, f.name)}
                          title={f.name}
                          className={`w-6 h-6 rounded-full border-2 transition-transform ${
                            currentFinish === f.name ? 'border-amber-400 scale-110 shadow-md' : 'border-slate-800 hover:scale-105'
                          }`}
                          style={{ backgroundColor: f.hex }}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Material Tags */}
                  <div className="flex flex-wrap gap-1.5 text-[10px] text-slate-400">
                    <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800">
                      {product.warrantyYears}-Yr Warranty
                    </span>
                    <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800">
                      {product.layouts.join(' / ')}
                    </span>
                  </div>

                  {/* Price & Action */}
                  <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-slate-500 uppercase font-mono block">Base Est. Price</span>
                      <span className="text-lg font-extrabold text-amber-400">
                        ${product.basePrice.toLocaleString()}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onSelectProduct(product)}
                        className="px-3 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 text-xs font-semibold"
                      >
                        Details
                      </button>

                      <button
                        onClick={() => onAddToCart(product, currentFinish, defaultLayout)}
                        className="px-3.5 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-md flex items-center gap-1.5 transition-colors"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Add Quote</span>
                      </button>
                    </div>
                  </div>

                </div>

              </div>
            );
          })}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-16 bg-slate-950 rounded-2xl border border-slate-800">
            <p className="text-slate-400 text-sm">No kitchen models found matching "{searchQuery}".</p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
              className="mt-3 px-4 py-2 rounded-lg bg-amber-500 text-slate-950 font-bold text-xs"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
