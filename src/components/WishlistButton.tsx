import React, { useRef } from 'react';
import { Heart } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useGSAPHoverAnimation } from '../hooks/useGSAPAnimation';
import { Product } from '../types';

interface WishlistButtonProps {
  product: Product;
  className?: string;
  showLabel?: boolean;
}

export const WishlistButton: React.FC<WishlistButtonProps> = ({
  product,
  className = '',
  showLabel = false,
}) => {
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const isFavorite = isInWishlist(product.id);

  useGSAPHoverAnimation(
    buttonRef,
    { scale: 1.2 },
    { scale: 1 }
  );

  const handleToggle = () => {
    if (isFavorite) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <button
      ref={buttonRef}
      onClick={handleToggle}
      className={`
        relative p-2 rounded-full transition-all duration-300
        ${isFavorite
          ? 'bg-red-500/20 text-red-500 hover:bg-red-500/30'
          : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
        }
        ${className}
      `}
      aria-label={isFavorite ? 'Remove from wishlist' : 'Add to wishlist'}
    >
      <Heart
        size={20}
        fill={isFavorite ? 'currentColor' : 'none'}
      />
      {showLabel && (
        <span className="ml-2 text-sm">
          {isFavorite ? 'Favorited' : 'Favorite'}
        </span>
      )}
    </button>
  );
};
