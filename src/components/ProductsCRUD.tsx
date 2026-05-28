import { useState } from 'react';
import { 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  SlidersHorizontal, 
  ShieldAlert, 
  TrendingUp, 
  Archive, 
  ChevronDown,
  Info,
  DollarSign
} from 'lucide-react';
import { Product, User } from '../types';
import { PRODUCT_CATEGORIES } from '../data';

interface ProductsCRUDProps {
  products: Product[];
  currentUser: User | null;
  onOpenAddModal: () => void;
  onOpenEditModal: (product: Product) => void;
  onDeleteProduct: (id: string) => void;
  addToast: (text: string, type: 'success' | 'error' | 'info') => void;
}

export default function ProductsCRUD({
  products,
  currentUser,
  onOpenAddModal,
  onOpenEditModal,
  onDeleteProduct,
  addToast
}: ProductsCRUDProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState<'All' | 'In Stock' | 'Low Stock' | 'Out of Stock'>('All');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const isAdmin = currentUser?.role === 'Admin';

  // Filter queries
  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    
    let matchesStatus = true;
    if (selectedStatus !== 'All') {
      matchesStatus = p.status === selectedStatus;
    }

    return matchesSearch && matchesCategory && matchesStatus;
  });

  const handleDeleteClick = (id: string) => {
    if (!isAdmin) {
      addToast('Unauthorized. Only Admins can execute hard deletions.', 'error');
      return;
    }
    setConfirmDeleteId(id);
  };

  const handleConfirmDelete = (id: string) => {
    onDeleteProduct(id);
    setConfirmDeleteId(null);
  };

  const getStatusStyle = (status: 'In Stock' | 'Low Stock' | 'Out of Stock') => {
    switch (status) {
      case 'In Stock':
        return 'bg-emerald-50 text-emerald-700 border-emerald-100 dark:bg-emerald-950/20 dark:text-emerald-300 dark:border-emerald-900/40';
      case 'Low Stock':
        return 'bg-amber-50 text-amber-700 border-amber-100 dark:bg-amber-950/20 dark:text-amber-300 dark:border-amber-900/40';
      case 'Out of Stock':
        return 'bg-rose-50 text-rose-700 border-rose-100 dark:bg-rose-950/20 dark:text-rose-300 dark:border-rose-900/40';
    }
  };

  return (
    <div className="space-y-6 font-sans">
      
      {/* Title Header with creation speed buttons */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Products Management Console</h2>
          <p className="text-xs text-slate-400 mt-0.5">Edit inventory specifications, adjust quantities, and catalog listings.</p>
        </div>
        
        <button
          onClick={onOpenAddModal}
          className="w-full sm:w-auto flex items-center justify-center gap-2 py-2.5 px-4 bg-indigo-650 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl shadow-md transition-transform hover:-translate-y-0.5 cursor-pointer shrink-0"
        >
          <Plus className="h-4.5 w-4.5" />
          <span>Add New Asset</span>
        </button>
      </div>

      {/* Query Filters Controller */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 bg-white dark:bg-slate-900 p-4 rounded-2.5xl border border-slate-100 dark:border-slate-800/80 shadow-xs">
        {/* Search bar */}
        <div className="relative sm:col-span-2">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
            <Search className="h-4 w-4" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search products by name or parameters..."
            className="block w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-slate-150 dark:border-slate-800 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500 placeholder:text-slate-400"
          />
        </div>

        {/* Category list filters */}
        <div className="relative">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="block w-full px-3 py-2 text-xs rounded-xl border border-slate-150 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-350 focus:outline-none focus:border-indigo-500"
          >
            {PRODUCT_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>{cat === 'All' ? 'All Categories' : cat}</option>
            ))}
          </select>
        </div>

        {/* Status filters */}
        <div className="relative">
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value as any)}
            className="block w-full px-3 py-2 text-xs rounded-xl border border-slate-150 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-350 focus:outline-none focus:border-indigo-500"
          >
            <option value="All">All Stocks</option>
            <option value="In Stock">In Stock Only</option>
            <option value="Low Stock">Low Stock Warnings</option>
            <option value="Out of Stock">SoldCount Out Only</option>
          </select>
        </div>
      </div>

      {/* Products Table grid card */}
      <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-3xl shadow-sm overflow-hidden">
        {filteredProducts.length === 0 ? (
          <div className="p-16 text-center text-slate-400">
            <Archive className="h-10 w-10 text-slate-300 mx-auto mb-4" />
            <h4 className="font-bold text-slate-700 dark:text-slate-200">No products match queries</h4>
            <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">Try clearing search values, selecting other categories, or register a new custom product above.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-100 dark:divide-slate-800/40">
              <thead className="bg-slate-50/50 dark:bg-slate-800/30">
                <tr>
                  <th scope="col" className="px-6 py-4 text-left text-[10.5px] font-mono font-bold text-slate-400 uppercase tracking-widest">Asset Details</th>
                  <th scope="col" className="px-6 py-4 text-left text-[10.5px] font-mono font-bold text-slate-400 uppercase tracking-widest">Category</th>
                  <th scope="col" className="px-6 py-4 text-left text-[10.5px] font-mono font-bold text-slate-400 uppercase tracking-widest">Pricing</th>
                  <th scope="col" className="px-6 py-4 text-left text-[10.5px] font-mono font-bold text-slate-400 uppercase tracking-widest">Stock Level</th>
                  <th scope="col" className="px-6 py-4 text-right text-[10.5px] font-mono font-bold text-slate-400 uppercase tracking-widest">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-transparent divide-y divide-slate-100 dark:divide-slate-800/40">
                {filteredProducts.map((prod) => (
                  <tr key={prod.id} className="hover:bg-slate-50/30 dark:hover:bg-slate-800/10 transition-colors">
                    
                    {/* Image name & desc */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-4">
                        <img 
                          src={prod.image} 
                          alt={prod.name} 
                          className="h-12 w-12 rounded-xl object-cover ring-2 ring-slate-100/50 dark:ring-slate-800 shadow-xs shrink-0" 
                        />
                        <div className="max-w-[190px] xl:max-w-xs min-w-0">
                          <span className="block text-xs font-bold text-slate-900 dark:text-white truncate">{prod.name}</span>
                          <span className="block text-[10px] text-slate-400 truncate mt-0.5">{prod.description}</span>
                        </div>
                      </div>
                    </td>

                    {/* Category pill */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                        {prod.category}
                      </span>
                    </td>

                    {/* Price USD */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-xs font-bold text-slate-900 dark:text-white font-mono">
                        {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(prod.price)}
                      </span>
                    </td>

                    {/* Stock status indicator pill */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${getStatusStyle(prod.status)}`}>
                          {prod.status}
                        </span>
                        <span className="text-[11px] font-medium text-slate-400 block font-mono">
                          {prod.stock} units
                        </span>
                      </div>
                    </td>

                    {/* CRUD Actions with Admin Guard block */}
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      {confirmDeleteId === prod.id ? (
                        <div className="inline-flex items-center gap-1.5 p-1 bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/40 rounded-lg">
                          <span className="text-[10px] text-rose-700 dark:text-rose-350 font-bold px-1.5">Delete?</span>
                          <button
                            onClick={() => handleConfirmDelete(prod.id)}
                            className="px-2 py-1 bg-rose-600 hover:bg-rose-500 text-white text-[9px] font-bold rounded"
                          >
                            Yep
                          </button>
                          <button
                            onClick={() => setConfirmDeleteId(null)}
                            className="px-2 py-1 bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-[9px] font-bold rounded"
                          >
                            No
                          </button>
                        </div>
                      ) : (
                        <div className="inline-flex items-center gap-2">
                          {/* Edit asset button */}
                          <button
                            onClick={() => {
                              if (!isAdmin) {
                                addToast('Unauthorized. Members are restricted to Read-Only values.', 'info');
                                return;
                              }
                              onOpenEditModal(prod);
                            }}
                            className={`p-1.5 border border-slate-100 dark:border-slate-800 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-indigo-600 transition-colors cursor-pointer
                              ${!isAdmin ? 'opacity-50 cursor-not-allowed' : ''}
                            `}
                            title={isAdmin ? 'Modify details' : 'Edit Restricted (Admin Only)'}
                          >
                            <Edit className="h-3.5 w-3.5 text-slate-500" />
                          </button>

                          {/* Delete asset button */}
                          <button
                            onClick={() => handleDeleteClick(prod.id)}
                            className={`p-1.5 border border-slate-105 dark:border-slate-800 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-955/20 hover:text-rose-600 transition-colors cursor-pointer
                              ${!isAdmin ? 'opacity-40 cursor-not-allowed' : ''}
                            `}
                            title={isAdmin ? 'Delete Asset' : 'Delete Restricted (Admin Only)'}
                          >
                            <Trash2 className="h-3.5 w-3.5 text-slate-500" />
                          </button>
                        </div>
                      )}
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Permissions Guard Warning helper box */}
      {!isAdmin && (
        <div className="p-4 bg-amber-50 dark:bg-amber-950/20 rounded-2.5xl border border-amber-100 dark:border-amber-900/50 text-amber-800 dark:text-amber-350 text-xs font-semibold flex items-start gap-3">
          <ShieldAlert className="h-5 w-5 shrink-0 text-amber-500" />
          <div>
            <span className="block font-bold">Read-Only Member Environment Preserved</span>
            <p className="font-medium mt-1 leading-relaxed text-[11px] text-amber-700/90 dark:text-amber-400">
              You are currently viewing under **Member** credentials. While you can browse catalogs and track configurations, you are restricted from modifying data (Edit and Delete triggers are greyed out). Register an **Admin** session profile to activate full write capabilities!
            </p>
          </div>
        </div>
      )}

    </div>
  );
}
