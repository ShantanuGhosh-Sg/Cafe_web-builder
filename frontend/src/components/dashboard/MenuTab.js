import React, { useState, useEffect } from 'react';
import { menuAPI } from '../../utils/api';
import toast from 'react-hot-toast';
import { FiPlus, FiTrash2, FiEdit2, FiSave, FiX, FiPackage } from 'react-icons/fi';

const CATEGORIES = ['Snacks', 'Beverages', 'Desserts', 'Main Course', 'Breakfast', 'Starters', 'Specials', 'Other'];
const CATEGORY_ICONS = { Snacks:'🍿', Beverages:'☕', Desserts:'🍮', 'Main Course':'🍛', Breakfast:'🥞', Starters:'🥗', Specials:'⭐', Other:'🍽️' };

const defaultItem = { name: '', price: '', category: 'Snacks', description: '', isVeg: true, imageUrl: '' };

export default function MenuTab({ business, onUpdate }) {
  const [menuItems, setMenuItems] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(defaultItem);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(null);

  useEffect(() => {
    if (business?.menuItems) setMenuItems(business.menuItems);
  }, [business]);

  const handleChange = (e) => {
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm({ ...form, [e.target.name]: val });
  };

  const handleAdd = async () => {
    if (!form.name.trim() || !form.price) {
      toast.error('Name and price are required');
      return;
    }
    setSaving(true);
    try {
      const res = await menuAPI.add({ ...form, price: parseFloat(form.price) });
      setMenuItems(res.data.menuItems);
      onUpdate({ menuItems: res.data.menuItems });
      setForm(defaultItem);
      setShowForm(false);
      toast.success('Menu item added! 🍽️');
    } catch (err) {
      toast.error('Failed to add item');
    } finally {
      setSaving(false);
    }
  };

  const handleUpdate = async () => {
    if (!form.name.trim() || !form.price) {
      toast.error('Name and price are required');
      return;
    }
    setSaving(true);
    try {
      const res = await menuAPI.update(editingId, { ...form, price: parseFloat(form.price) });
      setMenuItems(res.data.menuItems);
      onUpdate({ menuItems: res.data.menuItems });
      setEditingId(null);
      setForm(defaultItem);
      setShowForm(false);
      toast.success('Item updated!');
    } catch (err) {
      toast.error('Failed to update item');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    setDeleting(id);
    try {
      const res = await menuAPI.delete(id);
      setMenuItems(res.data.menuItems);
      onUpdate({ menuItems: res.data.menuItems });
      toast.success('Item removed');
    } catch (err) {
      toast.error('Failed to delete');
    } finally {
      setDeleting(null);
    }
  };

  const startEdit = (item) => {
    setForm({ name: item.name, price: item.price, category: item.category, description: item.description || '', isVeg: item.isVeg, imageUrl: item.imageUrl || '' });
    setEditingId(item._id);
    setShowForm(true);
  };

  const cancelForm = () => {
    setForm(defaultItem);
    setEditingId(null);
    setShowForm(false);
  };

  // Group by category
  const grouped = menuItems.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {});

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-xl font-bold text-stone-800">Menu Management</h2>
          <p className="text-stone-500 text-sm">{menuItems.length} items • Organized by category</p>
        </div>
        {!showForm && (
          <button onClick={() => setShowForm(true)} className="btn-primary">
            <FiPlus /> Add Item
          </button>
        )}
      </div>

      {/* Add/Edit form */}
      {showForm && (
        <div className="card border-amber-200 bg-amber-50/30 animate-slide-up">
          <h3 className="font-semibold text-stone-800 mb-4">
            {editingId ? '✏️ Edit Menu Item' : '➕ New Menu Item'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="label">Item Name *</label>
              <input type="text" name="name" value={form.name} onChange={handleChange}
                placeholder="e.g. Masala Chai" className="input-field" />
            </div>
            <div>
              <label className="label">Price (₹) *</label>
              <input type="number" name="price" value={form.price} onChange={handleChange}
                placeholder="e.g. 30" className="input-field" min="0" />
            </div>
            <div>
              <label className="label">Category</label>
              <select name="category" value={form.category} onChange={handleChange} className="input-field">
                {CATEGORIES.map(c => <option key={c} value={c}>{CATEGORY_ICONS[c]} {c}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Image URL (optional)</label>
              <input type="url" name="imageUrl" value={form.imageUrl} onChange={handleChange}
                placeholder="https://..." className="input-field" />
            </div>
            <div className="md:col-span-2">
              <label className="label">Description (optional)</label>
              <input type="text" name="description" value={form.description} onChange={handleChange}
                placeholder="e.g. Freshly brewed with ginger and cardamom" className="input-field" maxLength={200} />
            </div>
            <div className="flex items-center gap-3">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" name="isVeg" checked={form.isVeg} onChange={handleChange}
                  className="w-4 h-4 accent-green-500" />
                <span className="text-sm text-stone-700">
                  <span className={`inline-block w-3 h-3 rounded-sm border-2 mr-1 ${form.isVeg ? 'border-green-500 bg-green-500' : 'border-red-500 bg-red-500'}`}></span>
                  {form.isVeg ? '🟢 Vegetarian' : '🔴 Non-Vegetarian'}
                </span>
              </label>
            </div>
          </div>
          <div className="flex gap-3 mt-5">
            <button onClick={editingId ? handleUpdate : handleAdd} disabled={saving} className="btn-primary">
              {saving ? <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                : <FiSave />}
              {saving ? 'Saving...' : editingId ? 'Update Item' : 'Add to Menu'}
            </button>
            <button onClick={cancelForm} className="btn-secondary">
              <FiX /> Cancel
            </button>
          </div>
        </div>
      )}

      {/* Menu items */}
      {menuItems.length === 0 ? (
        <div className="card text-center py-16">
          <FiPackage className="text-stone-300 text-5xl mx-auto mb-4" />
          <h3 className="font-semibold text-stone-500 mb-2">No menu items yet</h3>
          <p className="text-stone-400 text-sm mb-4">Start adding your dishes and beverages</p>
          <button onClick={() => setShowForm(true)} className="btn-primary mx-auto">
            <FiPlus /> Add First Item
          </button>
        </div>
      ) : (
        Object.entries(grouped).map(([category, items]) => (
          <div key={category} className="card">
            <h3 className="font-semibold text-stone-700 mb-4 flex items-center gap-2">
              <span>{CATEGORY_ICONS[category]}</span> {category}
              <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">{items.length}</span>
            </h3>
            <div className="space-y-2">
              {items.map(item => (
                <div key={item._id}
                  className="flex items-center justify-between p-3 rounded-xl bg-stone-50 hover:bg-amber-50/50 transition-colors group">
                  <div className="flex items-center gap-3">
                    {item.imageUrl ? (
                      <img src={item.imageUrl} alt={item.name}
                        className="w-10 h-10 rounded-lg object-cover" />
                    ) : (
                      <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center text-lg">
                        {CATEGORY_ICONS[item.category]}
                      </div>
                    )}
                    <div>
                      <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-sm ${item.isVeg ? 'bg-green-500' : 'bg-red-500'}`}></span>
                        <p className="font-medium text-stone-800 text-sm">{item.name}</p>
                      </div>
                      {item.description && <p className="text-xs text-stone-500 mt-0.5">{item.description}</p>}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-semibold text-amber-700">₹{item.price}</span>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => startEdit(item)}
                        className="p-1.5 rounded-lg hover:bg-amber-100 text-amber-600 transition-colors">
                        <FiEdit2 size={14} />
                      </button>
                      <button onClick={() => handleDelete(item._id)} disabled={deleting === item._id}
                        className="p-1.5 rounded-lg hover:bg-red-100 text-red-500 transition-colors">
                        {deleting === item._id
                          ? <span className="w-3 h-3 border-2 border-red-500 border-t-transparent rounded-full animate-spin inline-block"></span>
                          : <FiTrash2 size={14} />}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
}
