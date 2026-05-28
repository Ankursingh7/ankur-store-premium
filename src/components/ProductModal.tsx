import React, { useState, useEffect } from 'react';
import { X, Save, Image as ImageIcon, Sparkles, Check } from 'lucide-react';
import { Product } from '../types';
import { DIRECTORY_PRESETS, PRODUCT_CATEGORIES } from '../data';

interface ProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (productData: Omit<Product, 'id' | 'createdAt' | 'status'> & { id?: string }) => void;
  editingProduct?: Product | null;
}

export default function ProductModal({ isOpen, onClose, onSave, editingProduct }: ProductModalProps) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState<number>(0);
  const [category, setCategory] = useState('Cloud Services');
  const [stock, setStock] = useState<number>(10);
  const [description, setDescription] = useState('');
  const [image, setImage] = useState(DIRECTORY_PRESETS[0].url);
  const [isCustomImage, setIsCustomImage] = useState(false);
  const [customImageUrl, setCustomImageUrl] = useState('');

  // Settle form on opening or switching mode
  useEffect(() => {
    if (editingProduct) {
      setName(editingProduct.name);
      setPrice(editingProduct.price);
      setCategory(editingProduct.category);
      setStock(editingProduct.stock);
      setDescription(editingProduct.description);
      
      const isPreset = DIRECTORY_PRESETS.some(p => p.url === editingProduct.image);
      if (isPreset) {
        setImage(editingProduct.image);
        setIsCustomImage(false);
      } else {
        setIsCustomImage(true);
        setCustomImageUrl(editingProduct.image);
      }
    } else {
      // Clear fields for add/create
      setName('');
      setPrice(0);
      setCategory('Cloud Services');
      setStock(10);
      setDescription('');
      setImage(DIRECTORY_PRESETS[0].url);
      setIsCustomImage(false);
      setCustomImageUrl('');
    }
  }, [editingProduct, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || price < 0 || stock < 0 || !description) {
      return;
    }

    const finalImage = isCustomImage ? (customImageUrl || DIRECTORY_PRESETS[0].url) : image;

    onSave({
      id: editingProduct?.id,
      name,
      price,
      category,
      stock,
      description,
      image: finalImage
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Modal Card */}
      <div className="relative bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full border border-slate-100 dark:border-slate-800 shadow-2xl overflow-hidden z-10 animate-scale-up font-sans">
        
        {/* Header toolbar */}
        <div className="px-6 py-4 border-b border-slate-150 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-800/30 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono tracking-wider text-indigo-500 uppercase font-semibold block">SaaS Database Editor</span>
            <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white mt-0.5">
              {editingProduct ? 'Update Inventory Asset' : 'Inject New Product'}
            </h3>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal Form body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          {/* Asset Title Name */}
          <div>
            <label htmlFor="prod-name" className="block text-xs font-bold text-slate-700 dark:text-slate-350 uppercase tracking-wider mb-2">
              Product Asset Name
            </label>
            <input
              id="prod-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Vortex Cloud Node"
              className="block w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500 placeholder:text-slate-400"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Price cost */}
            <div>
              <label htmlFor="prod-price" className="block text-xs font-bold text-slate-700 dark:text-slate-350 uppercase tracking-wider mb-2">
                Sale Price ($)
              </label>
              <input
                id="prod-price"
                type="number"
                step="0.01"
                min="0"
                required
                value={price}
                onChange={(e) => setPrice(parseFloat(e.target.value) || 0)}
                placeholder="0.00"
                className="block w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
              />
            </div>

            {/* Static Stock level */}
            <div>
              <label htmlFor="prod-stock" className="block text-xs font-bold text-slate-700 dark:text-slate-350 uppercase tracking-wider mb-2">
                Initial Stock Unit
              </label>
              <input
                id="prod-stock"
                type="number"
                min="0"
                required
                value={stock}
                onChange={(e) => setStock(parseInt(e.target.value) || 0)}
                placeholder="10"
                className="block w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Category Dropdown Selection */}
          <div>
            <label htmlFor="prod-cat" className="block text-xs font-bold text-slate-700 dark:text-slate-350 uppercase tracking-wider mb-2">
              Administrative Category
            </label>
            <select
              id="prod-cat"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="block w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
            >
              {PRODUCT_CATEGORIES.filter(c => c !== 'All').map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Unsplash Presets Image Selector */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-350 uppercase tracking-wider mb-2 flex items-center justify-between">
              <span>Image Banner Placement</span>
              <button
                type="button"
                onClick={() => setIsCustomImage(!isCustomImage)}
                className="text-[10.5px] font-sans font-bold text-indigo-650 dark:text-indigo-400 hover:underline hover:text-indigo-700 shrink-0 cursor-pointer"
              >
                {isCustomImage ? 'Choose Premium Presets' : 'Direct URL input'}
              </button>
            </label>

            {isCustomImage ? (
              <input
                type="url"
                required
                value={customImageUrl}
                onChange={(e) => setCustomImageUrl(e.target.value)}
                placeholder="https://images.unsplash.com/photo-..."
                className="block w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500 placeholder:text-slate-400 font-mono"
              />
            ) : (
              <div className="grid grid-cols-5 gap-2">
                {DIRECTORY_PRESETS.map((preset) => (
                  <button
                    key={preset.key}
                    type="button"
                    onClick={() => setImage(preset.url)}
                    className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all cursor-pointer group shrink-0
                      ${image === preset.url 
                        ? 'border-indigo-600 ring-2 ring-indigo-500/25' 
                        : 'border-transparent opacity-75 hover:opacity-100 hover:scale-[1.03]'
                      }
                    `}
                    title={preset.name}
                  >
                    <img 
                      src={preset.url} 
                      alt={preset.name} 
                      className="absolute inset-0 h-full w-full object-cover" 
                    />
                    {image === preset.url && (
                      <div className="absolute inset-x-0 bottom-0 bg-indigo-600/80 text-white p-0.5 flex items-center justify-center">
                        <Check className="h-3 w-3" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Description of product */}
          <div>
            <label htmlFor="prod-desc" className="block text-xs font-bold text-slate-700 dark:text-slate-350 uppercase tracking-wider mb-2">
              System Description
            </label>
            <textarea
              id="prod-desc"
              rows={3}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Outline deployment, midi properties, or matrices parameters..."
              className="block w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500 placeholder:text-slate-400"
            />
          </div>

          {/* Submit Action Block */}
          <div className="pt-4 flex items-center justify-end gap-3 border-t border-slate-100 dark:border-slate-800/60 bg-transparent">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl border border-slate-150 dark:border-slate-800 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center gap-1.5 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl shadow-md cursor-pointer"
            >
              <Save className="h-4 w-4" />
              <span>{editingProduct ? 'Commit Updates' : 'Inject Product'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
