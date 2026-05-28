import { motion } from 'motion/react';
import { Product } from '../types';
import { Heart, ShoppingCart, Trash2, Tag, Gift, Inbox } from 'lucide-react';

interface WishlistProps {
  wishlistProducts: Product[];
  onRemoveFromWishlist: (productId: string) => void;
  onAddToCart: (product: Product) => void;
  onNavigate: (view: any) => void;
}

export default function Wishlist({ 
  wishlistProducts, 
  onRemoveFromWishlist, 
  onAddToCart,
  onNavigate
}: WishlistProps) {
  
  return (
    <div id="wishlist-viewport" className="space-y-8 font-sans text-gray-800 dark:text-gray-100 pb-16">
      
      {/* Banner */}
      <div className="relative overflow-hidden rounded-3xl p-8 bg-gradient-to-r from-gray-900 to-gray-950 border border-white/5 shadow-xl">
        <div className="absolute top-0 right-10 w-32 h-32 bg-rose-500/5 rounded-full blur-2xl pointer-events-none" />
        <div className="relative z-10 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Heart className="h-4 w-4 text-rose-500" />
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-gray-400">FAVORITES COLLECTION</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold font-montserrat tracking-tight text-white">
              Ankur Vault Favorites
            </h1>
          </div>
          <span className="text-xs font-mono font-bold bg-rose-500/10 text-rose-400 px-3.5 py-1.5 rounded-full border border-rose-500/20">
            {wishlistProducts.length} Saved
          </span>
        </div>
      </div>

      {wishlistProducts.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-white/10 p-16 text-center space-y-4 bg-white/[0.01]">
          <div className="h-14 w-14 rounded-2xl bg-rose-500/10 text-rose-400 flex items-center justify-center mx-auto">
            <Heart className="h-7 w-7" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">Your Vault is Empty</h3>
            <p className="text-xs text-gray-400 mt-1 max-w-sm mx-auto leading-relaxed">
              Tag premium services or keyboard keycap configurations to safeguard them for telemetry session updates.
            </p>
          </div>
          <button 
            onClick={() => onNavigate('shop')}
            className="px-6 py-2.5 rounded-xl bg-gradient-to-tr from-[#7b2ff7] to-[#ff8800] text-white font-bold text-xs hover:shadow-lg transition-all cursor-pointer"
          >
            Browse Marketplace Catalog
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
          {wishlistProducts.map((p) => (
            <div 
              key={p.id}
              className="group relative rounded-2xl overflow-hidden bg-gradient-to-b from-[#15151a] to-[#0d0d0f] border border-white/5 hover:border-rose-500/40 transition-all duration-300 shadow-md flex flex-col justify-between"
            >
              <div className="relative aspect-video">
                <img 
                  src={p.image} 
                  alt={p.name} 
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-108"
                />
                <button
                  onClick={() => onRemoveFromWishlist(p.id)}
                  className="absolute top-3 right-3 h-8 w-8 rounded-full bg-black/60 border border-white/10 hover:border-white/30 text-rose-400 hover:text-rose-300 flex items-center justify-center transition-all cursor-pointer"
                  title="Remove from favorites"
                >
                  <Trash2 className="h-4 w-4" />
                </button>

                <span className={`absolute top-3 left-3 px-2 py-0.5 rounded-full text-[8.5px] font-bold tracking-widest uppercase text-white ${
                  p.status === 'In Stock' ? 'bg-emerald-500' :
                  p.status === 'Low Stock' ? 'bg-orange-500' : 'bg-red-500'
                }`}>
                  {p.status}
                </span>
              </div>

              <div className="p-4 space-y-3 flex-grow flex flex-col justify-between">
                <div className="space-y-1">
                  <span className="text-[9px] font-mono font-bold tracking-wider text-gray-500 uppercase">{p.category}</span>
                  <h3 className="text-xs font-bold text-white group-hover:text-[#ff8800] transition-colors truncate">{p.name}</h3>
                  <p className="text-[10px] text-gray-400 line-clamp-2 leading-relaxed">{p.description}</p>
                </div>

                <div className="pt-3.5 border-t border-white/5 flex items-center justify-between">
                  <span className="text-xs font-mono text-[#ffd700] font-bold">${p.price.toFixed(2)}</span>
                  <button
                    onClick={() => {
                      onAddToCart(p);
                      onRemoveFromWishlist(p.id);
                    }}
                    className="h-8 px-3.5 rounded-xl bg-[#7b2ff7] hover:bg-[#7b2ff7]/85 text-white font-bold text-[10px] flex items-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <ShoppingCart className="h-3 w-3" />
                    <span>Acquire</span>
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
}
