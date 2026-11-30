import React, { useState, useEffect, useContext } from 'react';
import { PlusCircle, Upload } from 'lucide-react';
import { AppContext } from '../context/AppContext';
import API from '../utils/api';
import DigitalFields from './forms/DigitalFields';
import ServiceFields from './forms/ServiceFields';

const EMPTY_FORM = {
  title: '', brand: '', price: '', originalPrice: '', countInStock: '999',
  category: '', image: '', downloadUrl: '', fileType: '', deliveryDays: '', revisions: '', description: ''
};

export default function AdminProductForm({ editingProduct, clearEdit }) {
  const { fetchProducts } = useContext(AppContext);
  const [productType, setProductType] = useState('Digital'); // ডিফল্ট Digital
  const [form, setForm] = useState(EMPTY_FORM);

  useEffect(() => {
    if (editingProduct) {
      setProductType(editingProduct.productType === 'Service' ? 'Service' : 'Digital');
      setForm({
        title: editingProduct.title || '',
        brand: editingProduct.brand || '',
        price: String(editingProduct.price || ''),
        originalPrice: editingProduct.originalPrice ? String(editingProduct.originalPrice) : '',
        countInStock: '999',
        category: editingProduct.category || '',
        image: editingProduct.image || '',
        downloadUrl: editingProduct.downloadUrl || '',
        fileType: editingProduct.fileType || '',
        deliveryDays: editingProduct.deliveryDays || '',
        revisions: editingProduct.revisions || '',
        description: editingProduct.description || ''
      });
    } else {
      setProductType('Digital');
      setForm(EMPTY_FORM);
    }
  }, [editingProduct]);

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0]; // [0] যোগ করা হয়েছে
    if (file) {
      // ১ মেগাবাইটের বেশি হলে সতর্কবার্তা (MongoDB নিরাপদ রাখার জন্য)
      if (file.size > 1024 * 1024) {
        alert('⚠️ Image size must be under 1MB! Or paste an Image URL.');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => setForm((prev) => ({ ...prev, image: reader.result }));
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      productType,
      brand: form.brand || 'Official',
      price: Number(form.price),
      originalPrice: form.originalPrice ? Number(form.originalPrice) : 0,
      countInStock: 999
    };

    try {
      if (editingProduct) {
        await API.put(`/products/${editingProduct._id}`, payload);
        alert('✅ Updated successfully!');
        clearEdit();
      } else {
        await API.post('/products', payload);
        alert('✅ Published live!');
        setForm(EMPTY_FORM);
        setProductType('Digital');
      }
      fetchProducts();
    } catch (error) {
      alert(error.response?.data?.message || '❌ Action failed');
    }
  };

  return (
    <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-xs">
      <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center">
        <PlusCircle className="w-5 h-5 text-primary mr-2" />
        {editingProduct ? `Edit ${productType}` : `Add New ${productType}`}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-3.5">
        {/* শুধুমাত্র Digital এবং Service সুইচার */}
        <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1 rounded-xl">
          {['Digital', 'Service'].map(type => (
            <button
              key={type}
              type="button"
              onClick={() => setProductType(type)}
              className={`py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                productType === type ? 'bg-slate-900 text-white shadow-xs' : 'text-slate-600'
              }`}
            >
              {type === 'Digital' ? '💻 Digital Product' : '🛠️ Agency Service'}
            </button>
          ))}
        </div>

        {productType === 'Digital' && <DigitalFields form={form} setForm={setForm} />}
        {productType === 'Service' && <ServiceFields form={form} setForm={setForm} />}

        <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-2">
          <input 
            type="text" 
            required 
            placeholder="Cover Image URL (https://...)" 
            className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs" 
            value={form.image} 
            onChange={e => setForm({ ...form, image: e.target.value })} 
          />
          <div className="flex items-center justify-between">
            <label className="cursor-pointer bg-slate-900 text-white text-xs font-bold py-1.5 px-3 rounded-lg inline-flex items-center space-x-1.5">
              <Upload className="w-3.5 h-3.5" /> <span>Upload from PC</span>
              <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
            </label>
            {form.image && <img src={form.image} alt="Preview" className="w-9 h-9 rounded object-cover border" />}
          </div>
        </div>

        <textarea 
          required 
          placeholder="Detailed Features & Specifications..." 
          className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-sm h-20" 
          value={form.description} 
          onChange={e => setForm({ ...form, description: e.target.value })}
        ></textarea>

        <div className="flex gap-2">
          <button type="submit" className="flex-grow btn-primary py-2.5 text-sm font-bold">
            {editingProduct ? 'Save Changes' : `Publish ${productType}`}
          </button>
          {editingProduct && (
            <button type="button" onClick={clearEdit} className="bg-slate-100 px-4 rounded-lg text-sm font-bold cursor-pointer">
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
