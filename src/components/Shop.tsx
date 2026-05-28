import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Product } from '../types';
import { 
  Search, 
  Sparkles, 
  SlidersHorizontal, 
  ShoppingCart, 
  Heart, 
  Eye, 
  Filter, 
  X, 
  PackageCheck, 
  ArrowUpDown,
  Tag
} from 'lucide-react';

interface ShopProps {
  products: Product[];
  onNavigateDetail: (product: Product) => void;
  onAddToCart: (product: Product, size?: string) => void;
  onAddToWishlist: (product: Product) => void;
  wishlistIds: string[];
}

export default function Shop({ 
  products, 
  onNavigateDetail, 
  onAddToCart, 
  onAddToWishlist,
  wishlistIds
}: ShopProps) {
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [maxPrice, setMaxPrice] = useState(350);
  const [sortBy, setSortBy] = useState<'default' | 'price-low' | 'price-high' | 'name'>('default');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  // Derive categories dynamically plus 'All' preset
  const categories = useMemo(() => {
    const list = Array.from(new Set(products.map(p => p.category)));
    return ['All', ...list];
  }, [products]);

  // Filter & sort logic
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search query match
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(p => p.name.toLowerCase().includes(query) || p.description.toLowerCase().includes(query));
    }

    // Category match
    if (selectedCategory !== 'All') {
      result = result.filter(p => p.category === selectedCategory);
    }

    // Price ceiling match
    result = result.filter(p => p.price <= maxPrice);

    // Sorting
    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'name') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [products, searchQuery, selectedCategory, maxPrice, sortBy]);

  return (
    <div id="shop-view-grid" className="space-y-8 font-sans text-gray-800 dark:text-gray-100 pb-16">
      
      {/* Banner Jumbotron block */}
      <div className="relative overflow-hidden rounded-3xl p-8 bg-gradient-to-r from-gray-900 via-[#121217] to-gray-950 border border-white/5 shadow-2xl backdrop-blur-xl">
        <div className="absolute top-0 right-1/4 w-44 h-44 bg-[#ff8800]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-10 w-44 h-44 bg-[#7b2ff7]/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 space-y-4">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold tracking-widest text-[#7b2ff7] bg-[#7b2ff7]/10 uppercase">ACTIVE CATALOG</span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#ff8800]" />
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold font-montserrat tracking-tight bg-gradient-to-r from-white via-gray-100 to-[#ff8800] bg-clip-text text-transparent leading-tight">
            The Cybernetic Marketplace
          </h1>
          <p className="text-xs text-gray-400 font-medium leading-relaxed max-w-xl">
            Acquire developer microservice configurations, custom synthesizers, keycaps, and virtual telemetry tools on demand. Use code <span className="text-[#ff8800] font-bold">ANKUR20</span> in your cart for immediate discounts.
          </p>
        </div>
      </div>

      {/* Main Grid: Filters Sidebar + Grid List */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Left Hand: Interactive Search & Filters Sidebar */}
        <div className="lg:col-span-1 rounded-3xl p-6 bg-[#0f0f12] border border-white/5 shadow-xl space-y-6 h-fit shrink-0">
          
          <div className="flex items-center justify-between border-b border-white/5 pb-4">
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-[#ff8800]" />
              <span className="font-bold text-sm tracking-wide text-white uppercase">Filter Panel</span>
            </div>
            <button 
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
                setMaxPrice(350);
                setSortBy('default');
              }}
              className="text-[10px] text-gray-400 hover:text-white underline transition-colors cursor-pointer"
            >
              Reset All
            </button>
          </div>

          {/* Search Input bar */}
          <div className="space-y-2">
            <span className="text-xs text-gray-400 font-semibold block">Quick Search keyword</span>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-500" />
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Find item..."
                className="w-full bg-[#050505] border border-white/10 text-xs pl-9 pr-3 py-2.5 rounded-xl font-medium focus:outline-none focus:border-[#7b2ff7] text-white"
              />
            </div>
          </div>

          {/* Category selection */}
          <div className="space-y-2">
            <span className="text-xs text-gray-400 font-semibold block">Product Categories</span>
            <div className="space-y-1">
              {categories.map((cat) => {
                const isSelected = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors cursor-pointer ${
                      isSelected 
                        ? 'bg-[#7b2ff7]/15 text-white border border-[#7b2ff7]/30' 
                        : 'text-gray-400 hover:bg-white/[0.02] hover:text-white border border-transparent'
                    }`}
                  >
                    <span>{cat}</span>
                    {isSelected && <span className="h-1.5 w-1.5 rounded-full bg-[#7b2ff7]" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Price Range Slider */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-gray-400">
              <span className="font-semibold text-gray-400">Price Ceiling</span>
              <span className="font-mono text-white text-xs font-bold">${maxPrice}</span>
            </div>
            <input 
              type="range" 
              min="20" 
              max="400" 
              step="5"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-[#ff8800] cursor-pointer"
            />
            <div className="flex justify-between text-[9px] font-mono text-gray-500">
              <span>$20</span>
              <span>$400</span>
            </div>
          </div>

          {/* Sorting rule dropdown */}
          <div className="space-y-2">
            <span className="text-xs text-gray-400 font-semibold block">Sort Parameters</span>
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full bg-[#050505] border border-white/10 focus:border-[#7b2ff7] rounded-xl text-xs px-3 py-2.5 text-gray-300 font-medium focus:outline-none appearance-none cursor-pointer"
              >
                <option value="default">Default Listings</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name">Name: Alphabetical</option>
              </select>
              <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                <ArrowUpDown className="h-3 w-3 text-gray-400" />
              </div>
            </div>
          </div>

        </div>

        {/* Right Hand: Product Grid Lists */}
        <div className="lg:col-span-3 space-y-6">
          
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-gray-400 font-bold uppercase tracking-wider">
              Showing {filteredProducts.length} premium artifact{filteredProducts.length === 1 ? '' : 's'}
            </span>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-white/10 p-12 text-center text-gray-400 bg-white/[0.01]">
              <div className="h-12 w-12 rounded-2xl bg-orange-500/10 flex items-center justify-center mx-auto mb-4 text-orange-400">
                <PackageCheck className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-white mb-1">No Matching Products Available</h3>
              <p className="text-xs text-gray-500 max-w-sm mx-auto">
                No items matching your criteria are in our vaults. Please try expanding your price slider or searching another term.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {filteredProducts.map((p) => {
                const isFavorited = wishlistIds.includes(p.id);
                return (
                  <div
                    key={p.id}
                    className="group relative rounded-2xl overflow-hidden glass-panel bg-gradient-to-b from-[#15151a] to-[#0d0d0f] hover:border-[#7b2ff7]/50 transition-all duration-300 hover:shadow-[0_12px_28px_rgba(123,47,247,0.15)] flex flex-col justify-between border border-white/5 border-b-2"
                  >
                    
                    {/* Glowing Accent line */}
                    <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#ff8800]/30 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />

                    {/* Image space with absolute triggers */}
                    <div className="relative aspect-video overflow-hidden bg-black/40">
                      <img 
                        src={p.image} 
                        alt={p.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                      />
                      
                      {/* Interactive Hover Screen overlays */}
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
                        <button
                          onClick={() => setQuickViewProduct(p)}
                          className="h-9 w-9 rounded-xl bg-white text-gray-900 flex items-center justify-center hover:scale-108 transition-all cursor-pointer shadow-lg"
                          title="Interactive Quick View"
                        >
                          <Eye className="h-4.5 w-4.5" />
                        </button>
                        <button
                          onClick={() => onNavigateDetail(p)}
                          className="h-9 px-4 rounded-xl bg-gradient-to-tr from-[#7b2ff7] to-[#ff8800] text-white font-bold text-xs flex items-center gap-1.5 hover:scale-105 transition-all cursor-pointer shadow-lg"
                        >
                          Specifications
                        </button>
                      </div>

                      {/* Stock Indicator details */}
                      <span className={`absolute top-3 left-3 px-2 py-0.5 rounded-full text-[9px] font-bold tracking-widest uppercase text-white shadow-md ${
                        p.status === 'In Stock' ? 'bg-emerald-500' :
                        p.status === 'Low Stock' ? 'bg-orange-500' : 'bg-red-500'
                      }`}>
                        {p.status}
                      </span>

                      {/* Wishlist Heart action toggle button */}
                      <button
                        onClick={() => onAddToWishlist(p)}
                        className={`absolute top-3 right-3 h-8 w-8 rounded-full flex items-center justify-center cursor-pointer transition-all ${
                          isFavorited 
                            ? 'bg-rose-500 border border-rose-400 text-white' 
                            : 'bg-black/60 border border-white/10 hover:border-white/30 text-white'
                        }`}
                      >
                        <Heart className={`h-4 w-4 ${isFavorited ? 'fill-current' : ''}`} />
                      </button>
                    </div>

                    {/* Content Section details */}
                    <div className="p-4 space-y-2 flex-grow flex flex-col justify-between">
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono tracking-wider font-bold text-gray-500 uppercase">{p.category}</span>
                          <span className="text-xs font-mono font-bold text-[#ff8800]">${p.price.toFixed(2)}</span>
                        </div>
                        <h3 className="text-sm font-bold text-white group-hover:text-[#ff8800] transition-colors line-clamp-1">
                          {p.name}
                        </h3>
                        <p className="text-[11px] leading-relaxed text-gray-400 line-clamp-2">
                          {p.description}
                        </p>
                      </div>

                      {/* CTA Add to Cart inline layout button */}
                      <div className="pt-4 border-t border-white/5 mt-3 flex items-center justify-between">
                        <span className="text-[10px] text-gray-500 font-semibold font-mono">Stock: {p.stock} units</span>
                        <button
                          onClick={() => onAddToCart(p)}
                          className="h-8 px-3 rounded-lg bg-orange-600 hover:bg-orange-500 transition-colors text-white font-semibold text-[11px] flex items-center gap-1.5 cursor-pointer shadow-md shadow-orange-950/20"
                        >
                          <ShoppingCart className="h-3 w-3" />
                          <span>Acquire</span>
                        </button>
                      </div>
                    </div>

                  </div>
                );
              })}
            </div>
          )}

        </div>

      </div>

      {/* 4. Quick View Modular Popup Dialog */}
      <AnimatePresence>
        {quickViewProduct && (
          <div id="quickview-modal-dialog" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
            
            <motion.div
              layoutId={`quickview-card-${quickViewProduct.id}`}
              className="relative w-full max-w-2xl rounded-3xl overflow-hidden glass-panel-neon-orange border border-white/10 bg-[#0c0c0e] shadow-2xl flex flex-col md:flex-row"
            >
              <button
                onClick={() => setQuickViewProduct(null)}
                className="absolute top-4 right-4 h-9 w-9 rounded-full bg-black/40 hover:bg-white/10 text-white flex items-center justify-center border border-white/10 transition-colors cursor-pointer z-10"
              >
                <X className="h-4.5 w-4.5" />
              </button>

              {/* Cover area */}
              <div className="md:w-1/2 aspect-video md:aspect-auto relative bg-[#0f0f12]">
                <img 
                  src={quickViewProduct.image} 
                  alt={quickViewProduct.name}
                  className="w-full h-full object-cover" 
                />
                <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#0c0c0e] to-transparent hidden md:block" />
              </div>

              {/* Data specifications column */}
              <div className="p-6 md:w-1/2 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold tracking-widest text-[#ff8800] bg-[#ff8800]/10 uppercase">
                    {quickViewProduct.category}
                  </span>
                  
                  <h2 className="text-lg font-bold text-white font-montserrat">
                    {quickViewProduct.name}
                  </h2>

                  <div className="flex items-center gap-3">
                    <span className="text-base font-mono font-bold text-[#ffd700]">${quickViewProduct.price.toFixed(2)}</span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-mono leading-none ${
                      quickViewProduct.status === 'In Stock' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
                    }`}>
                      {quickViewProduct.status}
                    </span>
                  </div>

                  <p className="text-xs text-gray-300 leading-relaxed">
                    {quickViewProduct.description}
                  </p>
                </div>

                <div className="space-y-3 pt-4 border-t border-white/5">
                  <div className="flex items-center justify-between text-xs text-gray-400">
                    <span>Authentic SaaS telemetry integration Ready</span>
                    <span className="font-mono text-gray-500 font-semibold">Code: AS-{quickViewProduct.id}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => {
                        onAddToCart(quickViewProduct);
                        setQuickViewProduct(null);
                      }}
                      className="py-2.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs cursor-pointer shadow-lg transition-transform hover:scale-102 flex items-center justify-center gap-1.5"
                    >
                      <ShoppingCart className="h-3.5 w-3.5" />
                      Add to Cart
                    </button>
                    <button
                      onClick={() => {
                        onNavigateDetail(quickViewProduct);
                        setQuickViewProduct(null);
                      }}
                      className="py-2.5 rounded-xl bg-[#0f0f12] hover:bg-white/5 border border-white/10 text-gray-300 hover:text-white font-bold text-xs cursor-pointer transition-colors text-center"
                    >
                      Full Details Specs
                    </button>
                  </div>
                </div>

              </div>

            </motion.div>

          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
