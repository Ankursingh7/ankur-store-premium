import { useState } from 'react';
import { motion } from 'motion/react';
import { Product } from '../types';
import { 
  Heart, 
  ShoppingCart, 
  ShieldCheck, 
  RefreshCw, 
  Truck, 
  Star, 
  Sparkles, 
  ArrowLeft,
  MessageSquarePlus
} from 'lucide-react';

interface ProductDetailProps {
  product: Product;
  products: Product[];
  onBack: () => void;
  onAddToCart: (product: Product, size: string) => void;
  onAddToWishlist: (product: Product) => void;
  wishlistIds: string[];
}

export default function ProductDetail({ 
  product, 
  products, 
  onBack, 
  onAddToCart,
  onAddToWishlist,
  wishlistIds
}: ProductDetailProps) {
  
  const [selectedSize, setSelectedSize] = useState('Default Node');
  const [reviewerName, setReviewerName] = useState('');
  const [reviewerText, setReviewerText] = useState('');
  const [reviewerRating, setReviewerRating] = useState(5);
  const [activeTab, setActiveTab] = useState<'specs' | 'reviews'>('specs');

  // Hardcoded premium default presets for user reviews
  const [userReviews, setUserReviews] = useState([
    { name: 'Karan Malhotra', text: 'Telemetry metrics integrate seamlessly with my local server engines. Performance speedup is easily 3.5x.', rating: 5, date: 'May 24, 2026' },
    { name: 'Natasha Verma', text: 'This synthesiser audio curve is incredibly precise. Worth every penny of our SaaS infrastructure fund.', rating: 4, date: 'May 20, 2026' }
  ]);

  // Handle new custom product reviews log
  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewerName.trim() || !reviewerText.trim()) return;

    const newRev = {
      name: reviewerName,
      text: reviewerText,
      rating: reviewerRating,
      date: new Date().toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' })
    };

    setUserReviews(prev => [newRev, ...prev]);
    setReviewerName('');
    setReviewerText('');
    setReviewerRating(5);
  };

  // Recommendations of similar category
  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  const isFavorited = wishlistIds.includes(product.id);

  // Configuration configurations list
  const sizes = product.category === 'Hardware' 
    ? ['Standard ANSI', 'ISO Nordic', 'PBT Double-Shot Custom'] 
    : ['Solo Sandbox Instance', 'Team Shared Cluster', 'Enterprise Global Node'];

  return (
    <div id="product-details-viewport" className="space-y-8 font-sans text-gray-800 dark:text-gray-100 pb-16">
      
      {/* Navigate Back header row */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-xs font-semibold text-[#ff8800] hover:text-[#ff8800]/75 transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return to Marketplace Catalog</span>
        </button>
        <span className="text-xs font-mono font-bold text-gray-400">Spec Node: AS-{product.id}</span>
      </div>

      {/* Main Dual columns section content specs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        
        {/* Visual Showcase (Cover art) */}
        <div className="space-y-4">
          <div className="relative rounded-3xl overflow-hidden border border-white/5 bg-black/40 aspect-video md:aspect-[4/3] group shadow-xl">
            <img 
              src={product.image} 
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
            />
            
            {/* Absolute badge */}
            <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-black/70 text-[#ff8800] border border-[#ff8800]/30">
              {product.category}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="bg-[#0f0f12] border border-white/5 p-4 rounded-2xl text-center space-y-1">
              <ShieldCheck className="h-4 w-4 mx-auto text-[#ff8800]" />
              <span className="text-[10px] text-gray-400 font-bold block">Digital Shield</span>
              <span className="text-[9px] text-gray-500 block">Encryption secure</span>
            </div>
            <div className="bg-[#0f0f12] border border-white/5 p-4 rounded-2xl text-center space-y-1">
              <RefreshCw className="h-4 w-4 mx-auto text-purple-400" />
              <span className="text-[10px] text-gray-400 font-bold block">Instant Delivery</span>
              <span className="text-[9px] text-gray-500 block">SaaS Cluster boot</span>
            </div>
            <div className="bg-[#0f0f12] border border-white/5 p-4 rounded-2xl text-center space-y-1">
              <Truck className="h-4 w-4 mx-auto text-[#ffd700]" />
              <span className="text-[10px] text-gray-400 font-bold block">Escrow Escrow</span>
              <span className="text-[9px] text-gray-500 block">Bangalore Hub dispatch</span>
            </div>
          </div>
        </div>

        {/* Specifications Data metrics column */}
        <div className="space-y-6">
          
          <div className="space-y-2">
            <h1 className="text-3xl font-extrabold font-montserrat tracking-tight text-white leading-tight">
              {product.name}
            </h1>
            <div className="flex items-center gap-3">
              <div className="flex text-[#ffd700]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current text-amber-400" />
                ))}
              </div>
              <span className="text-xs text-gray-400 font-medium">{userReviews.length} verification audits</span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 flex items-center justify-between">
            <div>
              <span className="text-2xl font-mono font-bold text-[#ffd700]">${product.price.toFixed(2)}</span>
              <span className="text-[10px] text-gray-500 ml-1">USD SaaS Registry</span>
            </div>
            <span className={`px-2.5 py-1 rounded-full text-xs font-mono font-bold leading-none ${
              product.status === 'In Stock' ? 'bg-emerald-500/10 text-emerald-400' :
              product.status === 'Low Stock' ? 'bg-orange-500/10 text-orange-400' : 'bg-red-500/10 text-red-400'
            }`}>
              {product.status} (Stock: {product.stock} units)
            </span>
          </div>

          <p className="text-xs text-gray-300 leading-relaxed">
            {product.description}
          </p>

          {/* Size configuration choosing sliders */}
          <div className="space-y-2.5">
            <span className="text-xs text-gray-400 font-semibold block">Select Infrastructure Cluster Scale</span>
            <div className="flex flex-wrap gap-2">
              {sizes.map((sz) => {
                const isSelected = selectedSize === sz;
                return (
                  <button
                    key={sz}
                    onClick={() => setSelectedSize(sz)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer border transition-all ${
                      isSelected 
                        ? 'bg-[#7b2ff7]/15 border-[#7b2ff7]/40 text-white' 
                        : 'bg-[#0f0f12] border-white/5 text-gray-400 hover:text-white'
                    }`}
                  >
                    {sz}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Core CTAs block */}
          <div className="flex gap-4 pt-4 border-t border-white/5">
            <button
              onClick={() => onAddToCart(product, selectedSize)}
              className="flex-1 py-3.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs shadow-lg transition-transform hover:scale-102 flex items-center justify-center gap-2 cursor-pointer"
            >
              <ShoppingCart className="h-4.5 w-4.5" />
              Acquire Infrastructure Node
            </button>
            <button
              onClick={() => onAddToWishlist(product)}
              className={`px-4 rounded-xl flex items-center justify-center cursor-pointer border transition-all ${
                isFavorited 
                  ? 'bg-rose-500 border-rose-400 text-white' 
                  : 'bg-[#0f0f12] border-white/5 text-gray-400 hover:text-white hover:border-white/20'
              }`}
            >
              <Heart className={`h-5 w-5 ${isFavorited ? 'fill-current' : ''}`} />
            </button>
          </div>

        </div>

      </div>

      {/* Tabs configuration list detail (Audit Specs vs Verified ratings reviews) */}
      <div className="pt-8 border-t border-white/5 space-y-6">
        
        <div className="flex gap-4 border-b border-white/5 pb-1">
          <button
            onClick={() => setActiveTab('specs')}
            className={`pb-3 font-semibold text-xs tracking-wider uppercase border-b-2 transition-all cursor-pointer ${
              activeTab === 'specs' ? 'border-[#ff8800] text-white' : 'border-transparent text-gray-400'
            }`}
          >
            Technical Spec Sheet
          </button>
          <button
            onClick={() => setActiveTab('reviews')}
            className={`pb-3 font-semibold text-xs tracking-wider uppercase border-b-2 transition-all cursor-pointer ${
              activeTab === 'reviews' ? 'border-[#7b2ff7] text-white' : 'border-transparent text-gray-400'
            }`}
          >
            User Verification Reviews ({userReviews.length})
          </button>
        </div>

        {activeTab === 'specs' ? (
          // Specs detail list grid
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#0f0f12] p-6 rounded-2xl border border-white/5">
            <div className="space-y-1">
              <span className="text-[10px] text-gray-500 uppercase font-mono font-bold block">Engine Core</span>
              <p className="text-xs text-white font-semibold">AS-V4 Multi-threaded container coordinator</p>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] text-gray-500 uppercase font-mono font-bold block">Virtual Mid-tier latency</span>
              <p className="text-xs text-white font-semibold">&lt; 14ms Global Point Edge</p>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] text-gray-500 uppercase font-mono font-bold block">Sandbox Database integrations</span>
              <p className="text-xs text-white font-semibold">Express REST / Socket ready connectivity</p>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] text-gray-500 uppercase font-mono font-bold block">Courier source dispatch</span>
              <p className="text-xs text-white font-semibold">Ankur Bangalore Tech Labs Hub</p>
            </div>
          </div>
        ) : (
          // Reviews system layout
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Reviews display list */}
            <div className="space-y-4">
              {userReviews.map((rev, index) => (
                <div key={index} className="bg-white/[0.02] border border-white/5 p-4 rounded-xl space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white">{rev.name}</span>
                    <span className="text-[9px] font-mono text-gray-500">{rev.date}</span>
                  </div>
                  <div className="flex text-[#ffd700]">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="h-3 w-3 fill-current text-amber-500" />
                    ))}
                  </div>
                  <p className="text-[11px] text-gray-300 leading-relaxed">{rev.text}</p>
                </div>
              ))}
            </div>

            {/* Custom Review contribution form */}
            <form onSubmit={handleAddReview} className="bg-[#0f0f12] p-5 rounded-2xl border border-white/5 space-y-4">
              <h3 className="text-xs uppercase tracking-widest text-[#7b2ff7] font-bold font-mono">Submit User Verification Audit</h3>
              
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <span className="text-[10px] text-gray-400 font-semibold block">Full Name</span>
                  <input 
                    type="text" 
                    value={reviewerName}
                    onChange={(e) => setReviewerName(e.target.value)}
                    placeholder="e.g. Anish Gupta"
                    className="w-full bg-[#050505] border border-white/10 text-xs px-3 py-2 rounded-xl focus:border-[#7b2ff7] focus:outline-none text-white"
                  />
                </div>
                <div className="space-y-1.5">
                  <span className="text-[10px] text-gray-400 font-semibold block">Audit Rating metric</span>
                  <select
                    value={reviewerRating}
                    onChange={(e) => setReviewerRating(Number(e.target.value))}
                    className="w-full bg-[#050505] border border-white/10 text-xs px-3 py-2 rounded-xl focus:border-[#7b2ff7] focus:outline-none text-gray-300"
                  >
                    <option value={5}>5 Stars - Pristine Scale</option>
                    <option value={4}>4 Stars - Highly Optimized</option>
                    <option value={3}>3 Stars - Average Telemetry</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="text-[10px] text-gray-400 font-semibold block">Detailed specifications feedback</span>
                <textarea 
                  rows={3}
                  value={reviewerText}
                  onChange={(e) => setReviewerText(e.target.value)}
                  placeholder="Record container performance, midi synthetics, scaling logs..."
                  className="w-full bg-[#050505] border border-white/10 text-xs p-3 rounded-xl focus:border-[#7b2ff7] focus:outline-none text-white"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2 rounded-xl bg-gradient-to-r from-[#7b2ff7] to-[#ff8800] text-white font-bold text-xs hover:shadow-md transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                <MessageSquarePlus className="h-3.5 w-3.5" />
                Commit Audit Verification
              </button>

            </form>

          </div>
        )}

      </div>

      {/* Related Products Recommendation slider footer */}
      {relatedProducts.length > 0 && (
        <div className="pt-8 border-t border-white/5 space-y-4">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#ff8800]" />
            <h2 className="text-sm font-bold uppercase tracking-wider text-white font-montserrat">Related Infrastructure Nodes</h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {relatedProducts.map((p) => (
              <div
                key={p.id}
                onClick={() => {
                  onBack();
                  setTimeout(() => {
                    onAddToCart(p, 'Default Cluster');
                  }, 50);
                }}
                className="bg-white/[0.01] hover:bg-white/[0.03] border border-white/5 flex gap-3 p-3.5 rounded-xl cursor-pointer transition-all hover:scale-[1.02]"
              >
                <img src={p.image} alt={p.name} className="h-10 w-16 object-cover rounded-lg" />
                <div className="min-w-0 flex-grow">
                  <h4 className="text-xs font-bold text-white truncate">{p.name}</h4>
                  <span className="text-[11px] font-mono text-[#ff8800] font-bold">${p.price.toFixed(2)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
