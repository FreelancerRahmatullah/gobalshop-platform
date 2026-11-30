import React, { useState, useContext } from 'react';
import { Trash2, Edit3, Package, DownloadCloud, Wrench } from 'lucide-react';
import { AppContext } from '../context/AppContext';
import API from '../utils/api';
import AdminProductForm from './AdminProductForm';
import { DEFAULT_DIGITAL_ITEMS } from '../data/digitalData';
import { DEFAULT_SERVICE_ITEMS } from '../data/defaultServices';

export default function AdminProducts() {
  const { products, fetchProducts } = useContext(AppContext);
  const [editingProduct, setEditingProduct] = useState(null);
  const [filterType, setFilterType] = useState('All');
  const [importing, setImporting] = useState(false);

  // শুধুমাত্র Digital এবং Service আইটেমগুলো রাখা হচ্ছে (Physical বাদ দেওয়া হলো)
  const storeItems = products.filter(p => p.productType === 'Digital' || p.productType === 'Service');

  const newDigital = DEFAULT_DIGITAL_ITEMS.filter(
    def => !storeItems.some(p => p.title.toLowerCase().trim() === def.title.toLowerCase().trim())
  );
  const newServices = DEFAULT_SERVICE_ITEMS.filter(
    def => !storeItems.some(p => p.title.toLowerCase().trim() === def.title.toLowerCase().trim())
  );

  const filteredProducts = filterType === 'All' 
    ? storeItems 
    : storeItems.filter(p => p.productType === filterType);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      await API.delete(`/products/${id}`);
      fetchProducts();
    }
  };

  const importNewItems = async (items, typeName) => {
    setImporting(true);
    try {
      for (const item of items) {
        const { _id, ...cleanItem } = item;
        await API.post('/products', cleanItem);
      }
      alert(`✅ ${items.length} new ${typeName} added to database!`);
      fetchProducts();
    } catch (err) {
      alert('❌ Import failed.');
    } finally {
      setImporting(false);
    }
  };

  return (
    <div className="grid lg:grid-cols-3 gap-8 items-start">
      {/* বাম পাশে: একক প্রোডাক্ট বা সার্ভিস অ্যাড ও এডিট ফর্ম */}
      <AdminProductForm editingProduct={editingProduct} clearEdit={() => setEditingProduct(null)} />

      {/* ডান পাশে: পরিচ্ছন্ন ক্যাটালগ লিস্ট */}
      <div className="lg:col-span-2">
        <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-xs">
          <div className="p-4 bg-slate-50/70 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {['All', 'Digital', 'Service'].map(type => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setFilterType(type)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                    filterType === type ? 'bg-slate-900 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {type === 'All' ? `All (${storeItems.length})` : `${type} (${storeItems.filter(p => p.productType === type).length})`}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              {newDigital.length > 0 && (
                <button
                  type="button"
                  onClick={() => importNewItems(newDigital, 'Digital Items')}
                  disabled={importing}
                  className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-3 py-2 rounded-lg inline-flex items-center space-x-1 cursor-pointer"
                >
                  <DownloadCloud className="w-3.5 h-3.5" />
                  <span>Import New Digital ({newDigital.length})</span>
                </button>
              )}

              {newServices.length > 0 && (
                <button
                  type="button"
                  onClick={() => importNewItems(newServices, 'Services')}
                  disabled={importing}
                  className="bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold px-3 py-2 rounded-lg inline-flex items-center space-x-1 cursor-pointer"
                >
                  <Wrench className="w-3.5 h-3.5" />
                  <span>Import New Services ({newServices.length})</span>
                </button>
              )}
            </div>
          </div>

          <div className="p-4 border-b border-slate-50 font-bold flex items-center justify-between">
            <span className="text-sm text-slate-800 flex items-center">
              <Package className="w-4 h-4 text-primary mr-1.5" /> {filterType} Catalog ({filteredProducts.length})
            </span>
            <span className="text-xs text-slate-400 font-normal">Click Edit or Delete individually</span>
          </div>

          <div className="divide-y divide-slate-100">
            {filteredProducts.length === 0 ? (
              <div className="p-10 text-center text-xs text-slate-400">
                No {filterType} items found. Use the form on the left to add one.
              </div>
            ) : (
              filteredProducts.map(p => (
                <div key={p._id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                  <div className="flex items-center space-x-3.5">
                    <img src={p.image} alt="" className="w-12 h-12 rounded-lg object-cover border" />
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded ${
                          p.productType === 'Digital' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'
                        }`}>
                          {p.productType}
                        </span>
                        <h3 className="font-bold text-slate-900 text-sm line-clamp-1">{p.title}</h3>
                      </div>
                      <span className="text-xs text-slate-500 font-bold block mt-1">
                        Category: {p.category} • <span className="text-[#f85606]">${Number(p.price).toFixed(2)}</span>
                      </span>
                    </div>
                  </div>
                  <div className="flex space-x-2 shrink-0">
                    <button type="button" onClick={() => setEditingProduct(p)} className="p-2 text-slate-400 hover:text-primary cursor-pointer" title="Edit Item"><Edit3 className="w-4 h-4" /></button>
                    <button type="button" onClick={() => handleDelete(p._id)} className="p-2 text-slate-400 hover:text-red-500 cursor-pointer" title="Delete Item"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
