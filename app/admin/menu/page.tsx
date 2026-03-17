"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
  Search,
  Plus,
  Edit2,
  Trash2,
  X,
  Star,
  Eye,
  EyeOff,
  Upload,
  Link as LinkIcon,
  Check,
  AlertCircle,
} from "lucide-react";
import { useMenuStore, MenuItem, MenuCategory } from "@/store/menuStore";
import { formatPrice } from "@/store/orderStore";
import toast from "react-hot-toast";

type ModalMode = "add" | "edit" | null;

interface ItemFormData {
  name: string;
  description: string;
  price: string;
  image: string;
  categoryId: string;
  featured: boolean;
}

const defaultFormData: ItemFormData = {
  name: "",
  description: "",
  price: "",
  image: "",
  categoryId: "",
  featured: false,
};

export default function MenuManagementPage() {
  const {
    categories,
    initializeFromJson,
    addItem,
    updateItem,
    deleteItem,
    toggleItemAvailability,
    toggleItemFeatured,
    getAllItems,
  } = useMenuStore();

  const [mounted, setMounted] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [modalMode, setModalMode] = useState<ModalMode>(null);
  const [formData, setFormData] = useState<ItemFormData>(defaultFormData);
  const [editingItem, setEditingItem] = useState<{ categoryId: string; itemId: string } | null>(null);
  const [imageInputMode, setImageInputMode] = useState<"url" | "preview">("url");
  const [deleteConfirm, setDeleteConfirm] = useState<{ categoryId: string; itemId: string } | null>(null);

  useEffect(() => {
    setMounted(true);
    initializeFromJson();
  }, [initializeFromJson]);

  if (!mounted) {
    return null;
  }

  const allItems = getAllItems();

  const filteredItems = allItems.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = categoryFilter === "all" || item.categoryId === categoryFilter;

    return matchesSearch && matchesCategory;
  });

  const openAddModal = () => {
    setFormData({
      ...defaultFormData,
      categoryId: categoryFilter !== "all" ? categoryFilter : categories[0]?.id || "",
    });
    setEditingItem(null);
    setModalMode("add");
  };

  const openEditModal = (categoryId: string, item: MenuItem) => {
    setFormData({
      name: item.name,
      description: item.description,
      price: item.price.toString(),
      image: item.image,
      categoryId,
      featured: item.featured || false,
    });
    setEditingItem({ categoryId, itemId: item.id });
    setModalMode("edit");
  };

  const closeModal = () => {
    setModalMode(null);
    setFormData(defaultFormData);
    setEditingItem(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const price = parseFloat(formData.price);
    if (isNaN(price) || price <= 0) {
      toast.error("Please enter a valid price");
      return;
    }

    if (!formData.name.trim() || !formData.description.trim() || !formData.image.trim()) {
      toast.error("Please fill in all required fields");
      return;
    }

    const itemData = {
      name: formData.name.trim(),
      description: formData.description.trim(),
      price,
      image: formData.image.trim(),
      featured: formData.featured,
    };

    if (modalMode === "add") {
      addItem(formData.categoryId, itemData);
      toast.success("Menu item added successfully!");
    } else if (modalMode === "edit" && editingItem) {
      updateItem(editingItem.categoryId, editingItem.itemId, itemData);
      toast.success("Menu item updated successfully!");
    }

    closeModal();
  };

  const handleDelete = (categoryId: string, itemId: string) => {
    deleteItem(categoryId, itemId);
    toast.success("Menu item deleted successfully!");
    setDeleteConfirm(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#F5E6C8] font-[family-name:var(--font-playfair)]">
            Menu Management
          </h1>
          <p className="text-[#F5E6C8]/60 mt-1">
            Add, edit, and manage your menu items
          </p>
        </div>
        <button
          onClick={openAddModal}
          className="flex items-center gap-2 px-6 py-3 bg-[#D4AF37] text-[#2C1810] font-semibold rounded-lg hover:bg-[#F4D03F] transition-colors"
        >
          <Plus className="w-5 h-5" />
          Add Item
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#F5E6C8]/50" />
          <input
            type="text"
            placeholder="Search menu items..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-[#2C1810] border border-[#D4AF37]/20 rounded-lg text-[#F5E6C8] placeholder-[#F5E6C8]/30 focus:border-[#D4AF37] focus:outline-none"
          />
        </div>

        {/* Category Filter */}
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="px-4 py-3 bg-[#2C1810] border border-[#D4AF37]/20 rounded-lg text-[#F5E6C8] focus:border-[#D4AF37] focus:outline-none min-w-[200px]"
        >
          <option value="all">All Categories</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-[#2C1810] border border-[#D4AF37]/20 rounded-lg p-4">
          <p className="text-[#F5E6C8]/60 text-sm">Total Items</p>
          <p className="text-2xl font-bold text-[#F5E6C8]">{allItems.length}</p>
        </div>
        <div className="bg-[#2C1810] border border-[#D4AF37]/20 rounded-lg p-4">
          <p className="text-[#F5E6C8]/60 text-sm">Categories</p>
          <p className="text-2xl font-bold text-[#F5E6C8]">{categories.length}</p>
        </div>
        <div className="bg-[#2C1810] border border-[#D4AF37]/20 rounded-lg p-4">
          <p className="text-[#F5E6C8]/60 text-sm">Featured Items</p>
          <p className="text-2xl font-bold text-[#D4AF37]">
            {allItems.filter((i) => i.featured).length}
          </p>
        </div>
        <div className="bg-[#2C1810] border border-[#D4AF37]/20 rounded-lg p-4">
          <p className="text-[#F5E6C8]/60 text-sm">Available</p>
          <p className="text-2xl font-bold text-green-400">
            {allItems.filter((i) => i.available !== false).length}
          </p>
        </div>
      </div>

      {/* Menu Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.length > 0 ? (
          filteredItems.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`bg-[#2C1810] border border-[#D4AF37]/20 rounded-xl overflow-hidden ${
                item.available === false ? "opacity-60" : ""
              }`}
            >
              {/* Image */}
              <div className="relative h-48">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover"
                />
                {item.featured && (
                  <div className="absolute top-2 left-2 px-2 py-1 bg-[#D4AF37] rounded-full flex items-center gap-1">
                    <Star className="w-3 h-3 text-[#2C1810]" />
                    <span className="text-xs font-semibold text-[#2C1810]">Featured</span>
                  </div>
                )}
                {item.available === false && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <span className="px-3 py-1 bg-red-500 text-white text-sm rounded-full">
                      Unavailable
                    </span>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-[#F5E6C8] font-semibold">{item.name}</h3>
                    <p className="text-[#F5E6C8]/50 text-xs">{item.categoryName}</p>
                  </div>
                  <span className="text-[#D4AF37] font-bold">
                    {formatPrice(item.price)}
                  </span>
                </div>
                <p className="text-[#F5E6C8]/60 text-sm mt-2 line-clamp-2">
                  {item.description}
                </p>

                {/* Actions */}
                <div className="flex items-center gap-2 mt-4 pt-4 border-t border-[#D4AF37]/10">
                  <button
                    onClick={() => toggleItemAvailability(item.categoryId, item.id)}
                    className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                      item.available !== false
                        ? "bg-green-500/10 text-green-400 hover:bg-green-500/20"
                        : "bg-red-500/10 text-red-400 hover:bg-red-500/20"
                    }`}
                  >
                    {item.available !== false ? (
                      <>
                        <Eye className="w-4 h-4" /> Available
                      </>
                    ) : (
                      <>
                        <EyeOff className="w-4 h-4" /> Hidden
                      </>
                    )}
                  </button>
                  <button
                    onClick={() => toggleItemFeatured(item.categoryId, item.id)}
                    className={`p-2 rounded-lg transition-colors ${
                      item.featured
                        ? "bg-[#D4AF37]/20 text-[#D4AF37]"
                        : "bg-[#1a0808] text-[#F5E6C8]/50 hover:text-[#D4AF37]"
                    }`}
                    title={item.featured ? "Remove from featured" : "Add to featured"}
                  >
                    <Star className="w-4 h-4" fill={item.featured ? "currentColor" : "none"} />
                  </button>
                  <button
                    onClick={() => openEditModal(item.categoryId, item)}
                    className="p-2 rounded-lg bg-[#1a0808] text-[#D4AF37] hover:bg-[#D4AF37]/20 transition-colors"
                    title="Edit item"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setDeleteConfirm({ categoryId: item.categoryId, itemId: item.id })}
                    className="p-2 rounded-lg bg-[#1a0808] text-red-400 hover:bg-red-500/20 transition-colors"
                    title="Delete item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="col-span-full text-center py-12">
            <Search className="w-12 h-12 mx-auto mb-3 text-[#F5E6C8]/30" />
            <p className="text-[#F5E6C8]/50">No menu items found</p>
          </div>
        )}
      </div>

      {/* Add/Edit Modal */}
      <AnimatePresence>
        {modalMode && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeModal}
              className="fixed inset-0 bg-black/60 z-50"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-xl bg-[#2C1810] border border-[#D4AF37]/20 rounded-2xl z-50 overflow-hidden flex flex-col max-h-[90vh]"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between p-6 border-b border-[#D4AF37]/20">
                <h2 className="text-xl font-semibold text-[#F5E6C8] font-[family-name:var(--font-playfair)]">
                  {modalMode === "add" ? "Add Menu Item" : "Edit Menu Item"}
                </h2>
                <button
                  onClick={closeModal}
                  className="p-2 rounded-lg text-[#F5E6C8]/50 hover:text-[#F5E6C8] hover:bg-[#D4AF37]/10 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Content */}
              <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">
                {/* Category */}
                <div>
                  <label className="block text-[#F5E6C8]/80 text-sm mb-2">Category</label>
                  <select
                    value={formData.categoryId}
                    onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                    className="w-full px-4 py-3 bg-[#1a0808] border border-[#D4AF37]/30 rounded-lg text-[#F5E6C8] focus:border-[#D4AF37] focus:outline-none"
                    required
                  >
                    <option value="">Select Category</option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Name */}
                <div>
                  <label className="block text-[#F5E6C8]/80 text-sm mb-2">Item Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g., Chicken Biryani"
                    className="w-full px-4 py-3 bg-[#1a0808] border border-[#D4AF37]/30 rounded-lg text-[#F5E6C8] placeholder-[#F5E6C8]/30 focus:border-[#D4AF37] focus:outline-none"
                    required
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="block text-[#F5E6C8]/80 text-sm mb-2">Description</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Describe the dish..."
                    rows={3}
                    className="w-full px-4 py-3 bg-[#1a0808] border border-[#D4AF37]/30 rounded-lg text-[#F5E6C8] placeholder-[#F5E6C8]/30 focus:border-[#D4AF37] focus:outline-none resize-none"
                    required
                  />
                </div>

                {/* Price */}
                <div>
                  <label className="block text-[#F5E6C8]/80 text-sm mb-2">Price (PKR)</label>
                  <input
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    placeholder="e.g., 850"
                    min="1"
                    className="w-full px-4 py-3 bg-[#1a0808] border border-[#D4AF37]/30 rounded-lg text-[#F5E6C8] placeholder-[#F5E6C8]/30 focus:border-[#D4AF37] focus:outline-none"
                    required
                  />
                </div>

                {/* Image */}
                <div>
                  <label className="block text-[#F5E6C8]/80 text-sm mb-2">Image URL</label>
                  <div className="flex gap-2">
                    <input
                      type="url"
                      value={formData.image}
                      onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                      placeholder="https://images.unsplash.com/..."
                      className="flex-1 px-4 py-3 bg-[#1a0808] border border-[#D4AF37]/30 rounded-lg text-[#F5E6C8] placeholder-[#F5E6C8]/30 focus:border-[#D4AF37] focus:outline-none"
                      required
                    />
                  </div>
                  {formData.image && (
                    <div className="mt-3 relative h-40 rounded-lg overflow-hidden border border-[#D4AF37]/20">
                      <Image
                        src={formData.image}
                        alt="Preview"
                        fill
                        className="object-cover"
                        onError={() => toast.error("Invalid image URL")}
                      />
                    </div>
                  )}
                </div>

                {/* Featured */}
                <label className="flex items-center gap-3 cursor-pointer">
                  <div
                    className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                      formData.featured
                        ? "bg-[#D4AF37] border-[#D4AF37]"
                        : "border-[#D4AF37]/50"
                    }`}
                  >
                    {formData.featured && <Check className="w-3 h-3 text-[#2C1810]" />}
                  </div>
                  <input
                    type="checkbox"
                    checked={formData.featured}
                    onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                    className="sr-only"
                  />
                  <span className="text-[#F5E6C8]">Featured Item</span>
                </label>
              </form>

              {/* Modal Footer */}
              <div className="flex gap-4 p-6 border-t border-[#D4AF37]/20">
                <button
                  type="button"
                  onClick={closeModal}
                  className="flex-1 px-6 py-3 border border-[#D4AF37]/30 text-[#F5E6C8] rounded-lg hover:bg-[#D4AF37]/10 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmit}
                  className="flex-1 px-6 py-3 bg-[#D4AF37] text-[#2C1810] font-semibold rounded-lg hover:bg-[#F4D03F] transition-colors"
                >
                  {modalMode === "add" ? "Add Item" : "Save Changes"}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {deleteConfirm && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDeleteConfirm(null)}
              className="fixed inset-0 bg-black/60 z-50"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-[#2C1810] border border-[#D4AF37]/20 rounded-2xl z-50 p-6"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 rounded-full bg-red-500/20">
                  <AlertCircle className="w-6 h-6 text-red-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[#F5E6C8]">Delete Item</h3>
                  <p className="text-[#F5E6C8]/60 text-sm">
                    Are you sure you want to delete this item? This action cannot be undone.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <button
                  onClick={() => setDeleteConfirm(null)}
                  className="flex-1 px-4 py-2 border border-[#D4AF37]/30 text-[#F5E6C8] rounded-lg hover:bg-[#D4AF37]/10 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleDelete(deleteConfirm.categoryId, deleteConfirm.itemId)}
                  className="flex-1 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                >
                  Delete
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
