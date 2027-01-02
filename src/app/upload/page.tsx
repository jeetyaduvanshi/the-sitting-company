"use client";

import { useState, useRef, useCallback, useEffect, DragEvent, ChangeEvent } from "react";
import Link from "next/link";
import {
  Upload,
  Layers,
  PhoneCall,
  ArrowLeft,
  CheckCircle2,
  RefreshCw,
  Edit3,
  Trash2,
  Star,
  Check,
  X,
  Plus,
  AlertCircle,
  Sparkles,
  Lock,
  Eye,
  EyeOff,
  LogOut,
  Phone,
  ExternalLink,
  FileSpreadsheet,
} from "lucide-react";
import BulkImportTab from "@/components/BulkImportTab";

type FormState = "idle" | "loading" | "success" | "error";
type Tab = "upload" | "import" | "manage" | "callbacks";

interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  price: string;
  bulkPrice?: string;
  minBulkQty?: string;
  image: string;
  tag?: string;
  createdAt?: string;
  isShowpiece?: boolean;
}

// ─── Categories ──────────────────────────────────────────────────────────────
const CATEGORIES = [
  { id: "office-chairs",       name: "Office Chairs",                  emoji: "🪑" },
  { id: "visitor-conference",  name: "Visitor & Conference Chairs",    emoji: "👥" },
  { id: "folding-chairs",      name: "Folding Chairs",                 emoji: "📐" },
  { id: "boss-chairs",         name: "Boss Chairs",                    emoji: "👑" },
  { id: "ergonomic-chairs",    name: "Ergonomic Chairs",               emoji: "⚙️" },
  { id: "bar-stools",          name: "Bar Stools",                     emoji: "🍹" },
  { id: "gaming-chairs",       name: "Gaming Chairs",                  emoji: "🎮" },
];

const TAGS = [
  { label: "No Tag",          value: "" },
  { label: "Signature",       value: "SIGNATURE" },
  { label: "Bestseller",      value: "BESTSELLER" },
  { label: "Limited Edition", value: "LIMITED EDITION" },
  { label: "New Arrival",     value: "NEW ARRIVAL" },
  { label: "Exclusive",       value: "EXCLUSIVE" },
];

// ─────────────────────────────────────────────────────────────────────────────
// EDIT MODAL (Mobile-Optimized Drawer with Sticky Bottom Bar)
// ─────────────────────────────────────────────────────────────────────────────
interface EditModalProps {
  product: Product;
  onClose: () => void;
  onSave: (updated: Product) => void;
}

function EditModal({ product, onClose, onSave }: EditModalProps) {
  const [name,         setName]         = useState(product.name);
  const [category,     setCategory]     = useState(product.category);
  const [description,  setDescription]  = useState(product.description || "");
  const [price,        setPrice]        = useState(product.price || "");
  const [bulkPrice,    setBulkPrice]    = useState(product.bulkPrice || "");
  const [minBulkQty,   setMinBulkQty]   = useState(product.minBulkQty || "");
  const [tag,          setTag]          = useState(product.tag || "");
  const [saving,       setSaving]       = useState(false);
  const [errorMsg,     setErrorMsg]     = useState("");
  const [saved,        setSaved]        = useState(false);

  const handleSave = async () => {
    if (!name.trim()) { setErrorMsg("Chair name cannot be empty."); return; }
    if (!category)    { setErrorMsg("Please select a category."); return; }
    setErrorMsg("");
    setSaving(true);
    try {
      const res = await fetch("/api/upload-chair", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: product.id,
          name: name.trim(),
          category,
          description: description.trim(),
          price: price.trim(),
          bulkPrice: bulkPrice.trim(),
          minBulkQty: minBulkQty.trim(),
          tag,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Update failed");
      setSaved(true);
      onSave({ ...product, ...data.product, name: name.trim(), category, description: description.trim(), price: price.trim(), bulkPrice: bulkPrice.trim(), minBulkQty: minBulkQty.trim(), tag });
      setTimeout(() => onClose(), 700);
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Slide-in Drawer (Full width on mobile, max-lg on desktop) */}
      <div className="fixed top-0 right-0 bottom-0 z-50 w-full sm:max-w-lg bg-[#FAF7F2] flex flex-col shadow-2xl overflow-y-auto">
        {/* Sticky Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-4 sm:px-6 py-4 bg-white/95 backdrop-blur-md border-b border-[#E8E3DA] flex-shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-10 h-10 rounded border border-[#E8E3DA] overflow-hidden bg-[#F5F0E8] flex-shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#C9A84C] block">
                Edit Product
              </span>
              <p
                className="text-sm sm:text-base font-bold text-[#111111] leading-tight truncate max-w-[200px] sm:max-w-[260px]"
                style={{ fontFamily: "var(--font-jakarta)" }}
              >
                {product.name}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center text-stone-500 hover:text-stone-900 border border-[#E8E3DA] hover:border-stone-400 bg-white rounded-md transition-colors flex-shrink-0"
          >
            <X size={16} />
          </button>
        </div>

        {/* Notice */}
        <div className="mx-4 sm:mx-6 mt-4 p-3 bg-amber-50 border border-amber-200/70 rounded-md flex items-start gap-2 flex-shrink-0">
          <Sparkles size={14} className="text-[#C9A84C] mt-0.5 flex-shrink-0" />
          <p className="text-xs text-amber-900 leading-relaxed font-medium">
            Edit details below and tap <strong>Save Changes</strong> at the bottom.
          </p>
        </div>

        {/* Form Fields (text-[16px] prevents iOS auto-zoom!) */}
        <div className="flex-1 px-4 sm:px-6 py-4 space-y-4">
          {/* Name */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-[#111111] mb-1">
              Chair Name <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-white border border-[#DDD7CC] focus:border-[#C9A84C] text-[#111111] text-[16px] sm:text-sm px-3.5 py-2.5 rounded-md outline-none transition-all"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-[#111111] mb-1">
              Category <span className="text-rose-500">*</span>
            </label>
            <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.name)}
                  className={`flex items-center gap-1.5 sm:gap-2 px-2.5 py-2 rounded-md border text-left text-xs transition-all ${
                    category === cat.name
                      ? "border-[#C9A84C] bg-[#FAF6EE] text-[#B8933A] font-bold"
                      : "border-[#E8E3DA] bg-white text-stone-600 hover:border-stone-400 hover:text-stone-900"
                  }`}
                >
                  <span className="text-sm">{cat.emoji}</span>
                  <span className="truncate text-[11px] sm:text-xs font-semibold">{cat.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-[#111111] mb-1">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="w-full bg-white border border-[#DDD7CC] focus:border-[#C9A84C] text-[#111111] text-[16px] sm:text-sm px-3.5 py-2.5 rounded-md outline-none transition-all resize-none leading-relaxed"
            />
          </div>

          {/* Retail Price */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-[#111111] mb-1">
              Price (Single Chair)
            </label>
            <input
              type="text"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="e.g. ₹8,499"
              className="w-full bg-white border border-[#DDD7CC] focus:border-[#C9A84C] text-[#111111] text-[16px] sm:text-sm px-3.5 py-2.5 rounded-md outline-none transition-all"
            />
          </div>

          {/* Wholesale / Bulk Rate + Min Quantity */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#111111] mb-1">
                Wholesale Price
              </label>
              <input
                type="text"
                value={bulkPrice}
                onChange={(e) => setBulkPrice(e.target.value)}
                placeholder="e.g. ₹6,999"
                className="w-full bg-[#FAF5E8] border border-[#E2D3AA] focus:border-[#C9A84C] text-[#111111] text-[16px] sm:text-sm px-3.5 py-2.5 rounded-md outline-none transition-all"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#111111] mb-1">
                Min. Bulk Qty
              </label>
              <input
                type="number"
                min="2"
                value={minBulkQty}
                onChange={(e) => setMinBulkQty(e.target.value)}
                placeholder="e.g. 6"
                className="w-full bg-[#FAF5E8] border border-[#E2D3AA] focus:border-[#C9A84C] text-[#111111] text-[16px] sm:text-sm px-3.5 py-2.5 rounded-md outline-none transition-all"
              />
            </div>
          </div>

          {/* Badge */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-[#111111] mb-1.5">
              Badge / Tag
            </label>
            <div className="flex flex-wrap gap-1.5">
              {TAGS.map((t) => (
                <button
                  key={t.value || "none"}
                  type="button"
                  onClick={() => setTag(t.value)}
                  className={`px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider rounded border transition-all ${
                    tag === t.value
                      ? "border-[#C9A84C] bg-[#FAF6EE] text-[#B8933A]"
                      : "border-[#E8E3DA] bg-white text-stone-600 hover:border-stone-400"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* Error Message */}
          {errorMsg && (
            <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded">
              <AlertCircle size={15} className="flex-shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}
        </div>

        {/* Sticky Bottom Action Bar — Always accessible on mobile! */}
        <div className="sticky bottom-0 z-20 px-4 sm:px-6 py-3.5 bg-white border-t border-[#E8E3DA] flex gap-2.5 shadow-[0_-4px_12px_rgba(0,0,0,0.05)]">
          <button
            onClick={handleSave}
            disabled={saving || saved}
            className={`flex-1 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider rounded-md transition-all flex items-center justify-center gap-2 min-h-[46px] ${
              saved
                ? "bg-emerald-600 text-white"
                : "bg-[#111111] hover:bg-[#C9A84C] text-white hover:text-[#111111] disabled:opacity-50"
            }`}
          >
            {saving ? (
              <RefreshCw size={14} className="animate-spin" />
            ) : saved ? (
              <Check size={15} />
            ) : (
              <Edit3 size={14} />
            )}
            {saving ? "Saving..." : saved ? "Saved!" : "Save Changes"}
          </button>
          <button
            onClick={onClose}
            disabled={saving}
            className="px-4 py-3 text-xs font-bold uppercase tracking-wider text-stone-600 border border-[#E8E3DA] hover:border-stone-400 rounded-md transition-colors min-h-[46px]"
          >
            Cancel
          </button>
        </div>
      </div>
    </>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// MANAGE TAB (Mobile-Optimized Touch Layout)
// ─────────────────────────────────────────────────────────────────────────────
function ManageTab() {
  const [products,           setProducts]           = useState<Product[]>([]);
  const [loading,            setLoading]            = useState(true);
  const [deletingId,         setDeletingId]         = useState<string | null>(null);
  const [confirmId,          setConfirmId]          = useState<string | null>(null);
  const [editProduct,        setEditProduct]        = useState<Product | null>(null);
  const [error,              setError]              = useState("");
  const [settingShowpieceId, setSettingShowpieceId] = useState<string | null>(null);
  const [filterCategory,     setFilterCategory]     = useState<string>("all");

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res  = await fetch("/api/upload-chair");
      const data = await res.json();
      setProducts(Array.isArray(data) ? data : []);
    } catch {
      setError("Failed to load products.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProducts(); }, []);

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    setError("");
    try {
      const res = await fetch("/api/upload-chair", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      if (!res.ok) throw new Error("Delete failed");
      setProducts((prev) => prev.filter((p) => p.id !== id));
      setConfirmId(null);
    } catch {
      setError("Failed to delete. Please try again.");
    } finally {
      setDeletingId(null);
    }
  };

  const handleSaved = (updated: Product) => {
    setProducts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
  };

  const handleSetShowpiece = async (product: Product) => {
    setSettingShowpieceId(product.id);
    setError("");
    try {
      const res = await fetch("/api/upload-chair", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: product.id, isShowpiece: true }),
      });
      if (!res.ok) throw new Error("Failed to set thumbnail");
      setProducts((prev) =>
        prev.map((p) => {
          if (p.id === product.id) return { ...p, isShowpiece: true };
          if (p.category === product.category) return { ...p, isShowpiece: false };
          return p;
        })
      );
    } catch {
      setError("Failed to set thumbnail. Please try again.");
    } finally {
      setSettingShowpieceId(null);
    }
  };

  const filteredProducts = filterCategory === "all"
    ? products
    : products.filter((p) => p.category === filterCategory);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-3">
        <RefreshCw size={24} className="animate-spin text-[#C9A84C]" />
        <p className="text-xs font-bold uppercase tracking-wider text-stone-500">
          Loading catalogue...
        </p>
      </div>
    );
  }

  return (
    <>
      {editProduct && (
        <EditModal
          product={editProduct}
          onClose={() => setEditProduct(null)}
          onSave={(updated) => handleSaved(updated)}
        />
      )}

      <div className="max-w-5xl mx-auto">
        {/* Top bar with count, category filter, refresh */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mb-5">
          <div>
            <h2
              className="text-xl sm:text-2xl font-extrabold text-[#111111]"
              style={{ fontFamily: "var(--font-jakarta)" }}
            >
              Current Catalogue
            </h2>
            <p className="text-xs text-stone-500 mt-0.5">
              {products.length} product{products.length !== 1 ? "s" : ""} across all collections
            </p>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            {/* Filter */}
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="flex-1 sm:flex-initial bg-white border border-[#E8E3DA] text-[16px] sm:text-xs font-medium text-stone-700 px-3 py-2 rounded-md outline-none focus:border-[#C9A84C]"
            >
              <option value="all">All ({products.length})</option>
              {CATEGORIES.map((c) => (
                <option key={c.id} value={c.name}>{c.name}</option>
              ))}
            </select>

            <button
              onClick={fetchProducts}
              className="flex items-center justify-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-stone-700 hover:text-stone-900 border border-[#E8E3DA] hover:border-stone-400 bg-white px-3 py-2 rounded-md transition-colors flex-shrink-0"
              title="Refresh Catalogue"
            >
              <RefreshCw size={13} />
              <span className="hidden xs:inline">Refresh</span>
            </button>
          </div>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-md flex items-center gap-2">
            <AlertCircle size={15} />
            <span>{error}</span>
          </div>
        )}

        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 bg-white border border-[#E8E3DA] rounded-lg px-4">
            <p className="text-base font-bold text-stone-800 mb-1" style={{ fontFamily: "var(--font-jakarta)" }}>
              No products found
            </p>
            <p className="text-xs text-stone-500">
              {filterCategory === "all"
                ? "Switch to the Upload tab to add your first chair."
                : "No products in this category yet."}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredProducts.map((product) => {
              const isConfirming = confirmId === product.id;
              const isDeleting   = deletingId === product.id;

              return (
                <div
                  key={product.id}
                  className={`bg-white border rounded-lg overflow-hidden transition-all duration-200 shadow-sm ${
                    isConfirming
                      ? "border-rose-300 bg-rose-50/40"
                      : "border-[#E8E3DA] hover:border-stone-300"
                  }`}
                >
                  <div className="p-3.5 sm:p-5 flex flex-col gap-3">
                    {/* Top Row: Thumbnail + Info */}
                    <div className="flex items-start gap-3 min-w-0">
                      {/* Thumbnail */}
                      <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-md overflow-hidden bg-[#F5F0E8] border border-[#E8E3DA] flex-shrink-0">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                        {product.isShowpiece && (
                          <div className="absolute top-1 left-1 bg-[#C9A84C] text-white p-0.5 rounded shadow-sm" title="Category Thumbnail">
                            <Star size={10} fill="currentColor" />
                          </div>
                        )}
                      </div>

                      {/* Info */}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5 flex-wrap mb-1">
                          <h3
                            className="font-bold text-sm sm:text-base text-[#111111] leading-snug line-clamp-2"
                            style={{ fontFamily: "var(--font-jakarta)" }}
                          >
                            {product.name}
                          </h3>
                          {product.tag && (
                            <span className="text-[8px] sm:text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 bg-[#FAF6EE] text-[#B8933A] border border-[#C9A84C]/40 rounded">
                              {product.tag}
                            </span>
                          )}
                          {product.price && product.price !== "0" && product.price !== "₹0" && (
                            <span className="text-[11px] sm:text-xs font-extrabold text-[#111111] bg-stone-100 px-1.5 py-0.5 rounded">
                              {product.price.startsWith("₹") ? product.price : `₹${product.price}`}
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-2 text-xs text-stone-500 flex-wrap">
                          <span className="font-semibold text-stone-700 text-[11px] sm:text-xs">{product.category}</span>
                          {product.bulkPrice && (
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#7C5E14] bg-[#FAF5E8] px-1.5 py-0.5 rounded border border-[#C9A84C]/40">
                              Wholesale {product.bulkPrice.startsWith("₹") ? product.bulkPrice : `₹${product.bulkPrice}`}
                              {product.minBulkQty ? ` · Min ${product.minBulkQty}` : ""}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Bottom Row: Action Buttons (Equal width touch buttons on mobile!) */}
                    <div className="border-t border-[#E8E3DA] pt-2.5">
                      {isConfirming ? (
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-rose-700 font-semibold hidden md:inline">
                            Confirm delete?
                          </span>
                          <button
                            onClick={() => handleDelete(product.id)}
                            disabled={isDeleting}
                            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 text-xs font-bold uppercase tracking-wider bg-rose-600 hover:bg-rose-700 text-white rounded transition-colors min-h-[40px]"
                          >
                            {isDeleting ? <RefreshCw size={12} className="animate-spin" /> : <Trash2 size={12} />}
                            <span>{isDeleting ? "Deleting..." : "Yes, Remove"}</span>
                          </button>
                          <button
                            onClick={() => setConfirmId(null)}
                            disabled={isDeleting}
                            className="flex-1 py-2.5 px-3 text-xs font-bold uppercase tracking-wider text-stone-600 border border-[#E8E3DA] hover:border-stone-400 rounded transition-colors min-h-[40px]"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <div className="grid grid-cols-3 gap-1.5 sm:flex sm:items-center sm:justify-end">
                          {/* Set as category thumbnail */}
                          <button
                            onClick={() => handleSetShowpiece(product)}
                            disabled={!!settingShowpieceId || product.isShowpiece === true}
                            className={`flex items-center justify-center gap-1 py-2 px-2 text-[11px] sm:text-xs font-bold rounded border transition-colors min-h-[38px] ${
                              product.isShowpiece
                                ? "bg-amber-50 text-[#B8933A] border-[#C9A84C]/40 cursor-default"
                                : "bg-white text-stone-600 border-[#E8E3DA] hover:border-stone-400 hover:text-stone-900"
                            }`}
                            title={product.isShowpiece ? "Category primary thumbnail" : "Set as Category thumbnail"}
                          >
                            {settingShowpieceId === product.id ? (
                              <RefreshCw size={12} className="animate-spin" />
                            ) : (
                              <Star size={13} fill={product.isShowpiece ? "currentColor" : "none"} />
                            )}
                            <span className="truncate">{product.isShowpiece ? "Thumb" : "Set Thumb"}</span>
                          </button>

                          {/* Edit */}
                          <button
                            onClick={() => { setConfirmId(null); setEditProduct(product); }}
                            className="flex items-center justify-center gap-1 py-2 px-3 text-[11px] sm:text-xs font-bold text-stone-700 bg-white border border-[#E8E3DA] hover:border-stone-400 hover:text-stone-900 rounded transition-colors min-h-[38px]"
                          >
                            <Edit3 size={13} />
                            <span>Edit</span>
                          </button>

                          {/* Remove */}
                          <button
                            onClick={() => setConfirmId(product.id)}
                            className="flex items-center justify-center gap-1 py-2 px-3 text-[11px] sm:text-xs font-bold text-rose-600 bg-white border border-[#E8E3DA] hover:border-rose-300 hover:bg-rose-50 rounded transition-colors min-h-[38px]"
                          >
                            <Trash2 size={13} />
                            <span>Remove</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}

const MAX_IMAGE_DIMENSION = 1600;
const MAX_INPUT_BYTES = 25 * 1024 * 1024;
const MAX_UPLOAD_BYTES = 4 * 1024 * 1024; // Safely under Vercel's 4.5MB body limit

const formatFileSize = (bytes: number): string => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
};

const isHeicFile = (file: File): boolean =>
  file.type === "image/heic" ||
  file.type === "image/heif" ||
  /\.(heic|heif)$/i.test(file.name);

const drawToCanvas = (
  img: HTMLImageElement,
  width: number,
  height: number,
  fillWhite: boolean
): HTMLCanvasElement | null => {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  if (fillWhite) {
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, width, height);
  }
  ctx.drawImage(img, 0, 0, width, height);
  return canvas;
};

const canvasToBlob = (
  canvas: HTMLCanvasElement,
  type: string,
  quality?: number
): Promise<Blob | null> =>
  new Promise((resolve) => canvas.toBlob(resolve, type, quality));

async function compressImage(file: File): Promise<File> {
  const objectUrl = URL.createObjectURL(file);
  let img: HTMLImageElement;
  try {
    img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error("Could not decode image"));
      el.src = objectUrl;
    });
  } finally {
    URL.revokeObjectURL(objectUrl);
  }

  let { naturalWidth: width, naturalHeight: height } = img;
  if (!width || !height) {
    throw new Error("Invalid image dimensions");
  }

  const maxSide = Math.max(width, height);
  if (maxSide > MAX_IMAGE_DIMENSION) {
    const scale = MAX_IMAGE_DIMENSION / maxSide;
    width = Math.round(width * scale);
    height = Math.round(height * scale);
  }

  const isPng = file.type === "image/png" || /\.png$/i.test(file.name);
  const heic = isHeicFile(file);

  // Small PNGs within dimensions can be kept as-is to preserve transparency
  if (isPng && maxSide <= MAX_IMAGE_DIMENSION && file.size <= 1.5 * 1024 * 1024) {
    return file;
  }

  // Try PNG first if original was PNG (preserves transparency)
  let outputType: "image/png" | "image/jpeg" = isPng ? "image/png" : "image/jpeg";
  let canvas = drawToCanvas(img, width, height, outputType === "image/jpeg");
  if (!canvas) return file;

  let blob = await canvasToBlob(canvas, outputType, outputType === "image/jpeg" ? 0.82 : undefined);

  // Fallback to JPEG if PNG is still heavy
  if (!blob || (outputType === "image/png" && blob.size > 1.5 * 1024 * 1024)) {
    outputType = "image/jpeg";
    canvas = drawToCanvas(img, width, height, true);
    if (!canvas) return file;
    blob = await canvasToBlob(canvas, outputType, 0.82);
  }

  // Stronger compression if still above Vercel's safe upload threshold
  if (blob && blob.size > MAX_UPLOAD_BYTES) {
    outputType = "image/jpeg";
    canvas = drawToCanvas(img, width, height, true);
    if (!canvas) return file;
    blob = await canvasToBlob(canvas, outputType, 0.65);
  }

  if (!blob) return file;

  // Keep original if it was already smaller, not HEIC, and safely under upload limit
  if (!heic && file.size <= MAX_UPLOAD_BYTES && blob.size >= file.size && maxSide <= MAX_IMAGE_DIMENSION) {
    return file;
  }

  const ext = outputType === "image/png" ? "png" : "jpg";
  const baseName = file.name.replace(/\.[^.]+$/, "") || "chair";
  return new File([blob], `${baseName}.${ext}`, {
    type: outputType,
    lastModified: Date.now(),
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// UPLOAD FORM (Mobile-Optimized Stepper & Input Layout)
// ─────────────────────────────────────────────────────────────────────────────
function UploadForm({ onSuccess }: { onSuccess: (name: string, cat: string) => void }) {
  const [formState, setFormState]       = useState<FormState>("idle");
  const [errorMsg, setErrorMsg]         = useState("");
  const [imageFile, setImageFile]       = useState<File | null>(null);
  const [originalSize, setOriginalSize] = useState<number | null>(null);
  const [compressing, setCompressing]   = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isDragging, setIsDragging]     = useState(false);
  const fileInputRef                    = useRef<HTMLInputElement>(null);
  const previewUrlRef                   = useRef<string | null>(null);

  const [name,          setName]          = useState("");
  const [category,      setCategory]      = useState("");
  const [description,   setDescription]   = useState("");
  const [price,         setPrice]         = useState("");
  const [bulkPrice,     setBulkPrice]     = useState("");
  const [minBulkQty,    setMinBulkQty]    = useState("6");
  const [tag,           setTag]           = useState("");
  const [step,          setStep]          = useState<1 | 2>(1);

  useEffect(() => {
    return () => {
      if (previewUrlRef.current) {
        URL.revokeObjectURL(previewUrlRef.current);
      }
    };
  }, []);

  const handleFile = useCallback(async (file: File) => {
    const heic = isHeicFile(file);
    if (!file.type.startsWith("image/") && !heic) {
      setErrorMsg("Please upload a valid image file (JPG, PNG, WEBP, HEIC).");
      return;
    }
    if (file.size > MAX_INPUT_BYTES) {
      setErrorMsg("Image size must be under 25MB.");
      return;
    }

    setErrorMsg("");
    setCompressing(true);

    try {
      const processed = await compressImage(file);
      if (processed.size > MAX_UPLOAD_BYTES) {
        setErrorMsg("Photo is still too large after compression (> 4MB). Please crop or choose another image.");
        return;
      }

      if (previewUrlRef.current) {
        URL.revokeObjectURL(previewUrlRef.current);
      }
      const nextPreview = URL.createObjectURL(processed);
      previewUrlRef.current = nextPreview;

      setOriginalSize(file.size);
      setImageFile(processed);
      setImagePreview(nextPreview);
    } catch {
      setErrorMsg(
        heic
          ? "This browser cannot convert HEIC photos directly. Please select a JPG/PNG photo or take a screenshot and upload it."
          : "Could not process this image. Please try a different JPG, PNG, or WEBP photo."
      );
    } finally {
      setCompressing(false);
    }
  }, []);

  const onDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) void handleFile(file);
  };

  const onFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) void handleFile(file);
    e.target.value = "";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (compressing)         { setErrorMsg("Please wait while the photo is being optimized."); return; }
    if (!name.trim())        { setErrorMsg("Chair name is required."); return; }
    if (!category)           { setErrorMsg("Please select a category."); return; }
    if (!description.trim()) { setErrorMsg("Description is required."); return; }
    if (!price.trim())       { setErrorMsg("Price is required."); return; }
    if (!imageFile)          { setErrorMsg("Please upload a chair image."); return; }

    setErrorMsg("");
    setFormState("loading");

    try {
      const fd = new FormData();
      fd.append("name",         name.trim());
      fd.append("category",     category);
      fd.append("description",  description.trim());
      fd.append("price",        price.trim());
      if (bulkPrice.trim())  fd.append("bulkPrice",  bulkPrice.trim());
      if (minBulkQty.trim()) fd.append("minBulkQty", minBulkQty.trim());
      if (tag) fd.append("tag", tag);
      fd.append("image", imageFile);

      const res  = await fetch("/api/upload-chair", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed.");
      setFormState("success");
      onSuccess(data.product?.name || name, category);
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
      setFormState("error");
    }
  };

  return (
    <div className="max-w-5xl mx-auto">
      {/* Step Indicator (Clean pills on mobile) */}
      <div className="flex items-center justify-center gap-2 sm:gap-3 mb-6 sm:mb-10">
        {[1, 2].map((s) => (
          <div key={s} className="flex items-center gap-2 sm:gap-3">
            {s === 2 && <div className="w-6 sm:w-10 h-px bg-[#E8E3DA]" />}
            <div
              className={`flex items-center gap-1.5 sm:gap-2.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border transition-all ${
                step === s
                  ? "border-[#111111] bg-[#111111] text-white shadow-sm"
                  : step > s
                  ? "border-emerald-600 bg-emerald-50 text-emerald-700 font-bold"
                  : "border-[#E8E3DA] bg-white text-stone-500"
              }`}
            >
              <span
                className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full flex items-center justify-center text-[9px] sm:text-[10px] font-bold ${
                  step === s
                    ? "bg-white text-[#111111]"
                    : step > s
                    ? "bg-emerald-600 text-white"
                    : "bg-stone-100 text-stone-600"
                }`}
              >
                {step > s ? <Check size={11} strokeWidth={3} /> : s}
              </span>
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider">
                {s === 1 ? "1. Category" : "2. Details"}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* ── STEP 1: CATEGORY SELECTION ── */}
      {step === 1 && (
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-5 sm:mb-8">
            <h3
              className="text-lg sm:text-2xl font-extrabold text-[#111111]"
              style={{ fontFamily: "var(--font-jakarta)" }}
            >
              Choose Collection Category
            </h3>
            <p className="text-xs text-stone-500 mt-1">
              Tap a category to add your new chair
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5 mb-6 sm:mb-8">
            {CATEGORIES.map((cat) => {
              const isSelected = category === cat.name;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => { setCategory(cat.name); setErrorMsg(""); }}
                  className={`relative p-3.5 sm:p-5 rounded-lg border text-center transition-all duration-200 flex flex-col items-center justify-center gap-2 sm:gap-3 group active:scale-[0.98] ${
                    isSelected
                      ? "border-2 border-[#111111] bg-white shadow-md ring-2 ring-[#C9A84C]/20"
                      : "border-[#E8E3DA] bg-white hover:border-[#C9A84C] hover:shadow-sm"
                  }`}
                >
                  {isSelected && (
                    <span className="absolute top-2 right-2 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#111111] text-white flex items-center justify-center">
                      <Check size={11} strokeWidth={3} />
                    </span>
                  )}
                  <span className="text-2xl sm:text-3xl group-hover:scale-110 transition-transform duration-200">
                    {cat.emoji}
                  </span>
                  <p
                    className={`text-xs sm:text-sm font-bold leading-tight transition-colors ${
                      isSelected ? "text-[#111111]" : "text-stone-700 group-hover:text-[#111111]"
                    }`}
                    style={{ fontFamily: "var(--font-jakarta)" }}
                  >
                    {cat.name}
                  </p>
                </button>
              );
            })}
          </div>

          {errorMsg && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-md text-center">
              {errorMsg}
            </div>
          )}

          <div className="flex flex-col items-center gap-3">
            {category && (
              <p className="text-xs text-stone-600">
                Selected: <span className="font-bold text-[#111111]">{category}</span>
              </p>
            )}
            <button
              type="button"
              onClick={() => {
                if (!category) { setErrorMsg("Please select a category first."); return; }
                setErrorMsg("");
                setStep(2);
              }}
              disabled={!category}
              className="w-full sm:w-auto px-10 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-white bg-[#111111] hover:bg-[#C9A84C] hover:text-[#111111] rounded-md transition-all shadow-sm disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2 min-h-[48px]"
            >
              <span>Continue to Details</span>
              <span>→</span>
            </button>
          </div>
        </div>
      )}

      {/* ── STEP 2: CHAIR DETAILS ── */}
      {step === 2 && (
        <form onSubmit={handleSubmit} className="max-w-5xl mx-auto">
          {/* Category banner */}
          <div className="flex items-center justify-between mb-5 sm:mb-8 p-3 sm:p-4 bg-white border border-[#E8E3DA] rounded-lg shadow-sm">
            <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
              <span className="text-xl sm:text-2xl flex-shrink-0">
                {CATEGORIES.find((c) => c.name === category)?.emoji || "🪑"}
              </span>
              <div className="min-w-0">
                <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-stone-500">
                  Target Category
                </p>
                <p
                  className="text-sm sm:text-base font-extrabold text-[#111111] truncate"
                  style={{ fontFamily: "var(--font-jakarta)" }}
                >
                  {category}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setStep(1)}
              className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-stone-600 hover:text-stone-900 border border-[#E8E3DA] hover:border-stone-400 bg-[#FAF7F2] px-2.5 sm:px-3.5 py-1.5 rounded transition-all flex-shrink-0"
            >
              Change
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-8">
            {/* LEFT: Photo + Badge */}
            <div className="space-y-4 sm:space-y-6">
              {/* Image Upload Box */}
              <div className="bg-white border border-[#E8E3DA] rounded-lg p-4 sm:p-5 shadow-sm">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#111111] mb-2 sm:mb-3">
                  Chair Photo <span className="text-rose-500">*</span>
                </label>

                <div
                  onDrop={onDrop}
                  onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                  onDragLeave={() => setIsDragging(false)}
                  onClick={() => fileInputRef.current?.click()}
                  className={`relative aspect-[4/3] sm:aspect-square w-full border-2 border-dashed rounded-lg flex flex-col items-center justify-center cursor-pointer transition-all overflow-hidden active:scale-[0.99] ${
                    isDragging
                      ? "border-[#111111] bg-[#FAF6EE]"
                      : "border-[#DDD7CC] hover:border-[#C9A84C] bg-[#FAF7F2]"
                  }`}
                >
                  {compressing ? (
                    <div className="flex flex-col items-center gap-2.5 p-4 text-center select-none">
                      <RefreshCw size={24} className="animate-spin text-[#C9A84C]" />
                      <p className="text-xs font-bold uppercase tracking-wider text-stone-600">
                        Optimizing photo for upload...
                      </p>
                    </div>
                  ) : imagePreview ? (
                    <>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={imagePreview}
                        alt="Preview"
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 active:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2 text-white">
                        <Upload size={24} />
                        <span className="text-xs font-bold uppercase tracking-wider">
                          Change Photo
                        </span>
                      </div>
                    </>
                  ) : (
                    <div className="flex flex-col items-center gap-2 sm:gap-3 p-4 sm:p-6 text-center select-none">
                      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white border border-[#E8E3DA] shadow-sm flex items-center justify-center text-[#C9A84C]">
                        <Upload size={20} />
                      </div>
                      <div>
                        <p
                          className="text-sm sm:text-base font-bold text-[#111111] mb-0.5 sm:mb-1"
                          style={{ fontFamily: "var(--font-jakarta)" }}
                        >
                          Tap to select or take photo
                        </p>
                        <p className="text-xs text-stone-500">
                          Supports camera &amp; gallery
                        </p>
                      </div>
                      <p className="text-[9px] sm:text-[10px] uppercase font-bold tracking-widest text-stone-400">
                        JPG · PNG · WEBP · HEIC · Auto-compressed
                      </p>
                    </div>
                  )}
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/heic,image/heif,.heic,.heif"
                    className="hidden"
                    onChange={onFileChange}
                  />
                </div>

                {imageFile && (
                  <div className="mt-2.5 flex items-center justify-between gap-2 px-3 py-2 bg-[#FAF7F2] border border-[#E8E3DA] rounded text-xs text-stone-600">
                    <span className="font-semibold truncate max-w-[170px] sm:max-w-[220px] text-stone-800">
                      {imageFile.name}
                    </span>
                    <span className="text-stone-500 font-mono text-[10px] sm:text-[11px] flex-shrink-0">
                      {originalSize && originalSize > imageFile.size
                        ? `${formatFileSize(originalSize)} → ${formatFileSize(imageFile.size)}`
                        : formatFileSize(imageFile.size)}
                    </span>
                  </div>
                )}
              </div>

              {/* Tag / Badge */}
              <div className="bg-white border border-[#E8E3DA] rounded-lg p-4 sm:p-5 shadow-sm">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#111111] mb-2 sm:mb-3">
                  Store Badge <span className="text-stone-400 font-normal">(optional)</span>
                </label>
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {TAGS.map((t) => (
                    <button
                      key={t.value || "none"}
                      type="button"
                      onClick={() => setTag(t.value)}
                      className={`px-2.5 sm:px-3 py-1.5 sm:py-2 text-[11px] sm:text-xs font-bold uppercase tracking-wider rounded border transition-all ${
                        tag === t.value
                          ? "border-[#111111] bg-[#111111] text-white"
                          : "border-[#E8E3DA] bg-white text-stone-600 hover:border-stone-400"
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT: Text fields + Submit (text-[16px] for mobile safari!) */}
            <div className="bg-white border border-[#E8E3DA] rounded-lg p-4 sm:p-6 shadow-sm space-y-3.5 sm:space-y-4">
              {/* Chair Name */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#111111] mb-1">
                  Chair Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Ergonomic Executive High-Back Chair"
                  className="w-full bg-[#FAF7F2] border border-[#DDD7CC] focus:border-[#C9A84C] focus:bg-white text-[#111111] text-[16px] sm:text-sm px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-md outline-none transition-all"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#111111] mb-1">
                  Description <span className="text-rose-500">*</span>
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  placeholder="Describe material, ergonomics, adjustability, warranty..."
                  className="w-full bg-[#FAF7F2] border border-[#DDD7CC] focus:border-[#C9A84C] focus:bg-white text-[#111111] text-[16px] sm:text-sm px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-md outline-none transition-all resize-none leading-relaxed"
                />
              </div>

              {/* Price (Single Chair) */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#111111] mb-1">
                  Price (Single Chair) <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="e.g. ₹8,499"
                  className="w-full bg-[#FAF7F2] border border-[#DDD7CC] focus:border-[#C9A84C] focus:bg-white text-[#111111] text-[16px] sm:text-sm px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-md outline-none transition-all"
                />
              </div>

              {/* Wholesale / Bulk Rate + Min Quantity */}
              <div className="p-3.5 sm:p-4 bg-[#FAF5E8] border border-[#E2D3AA] rounded-lg space-y-2.5">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#7C5E14]">
                  Wholesale / Bulk Rate <span className="font-normal text-stone-500">(optional)</span>
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-700 mb-1">
                      Bulk Price / Chair
                    </label>
                    <input
                      type="text"
                      value={bulkPrice}
                      onChange={(e) => setBulkPrice(e.target.value)}
                      placeholder="e.g. ₹6,999"
                      className="w-full bg-white border border-[#DDD7CC] focus:border-[#C9A84C] text-[#111111] text-[16px] sm:text-sm px-3 py-2.5 rounded-md outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-700 mb-1">
                      Min. Quantity
                    </label>
                    <input
                      type="number"
                      min="2"
                      value={minBulkQty}
                      onChange={(e) => setMinBulkQty(e.target.value)}
                      placeholder="6"
                      className="w-full bg-white border border-[#DDD7CC] focus:border-[#C9A84C] text-[#111111] text-[16px] sm:text-sm px-3 py-2.5 rounded-md outline-none transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* Error Box */}
              {(errorMsg || formState === "error") && (
                <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-md">
                  <AlertCircle size={15} className="flex-shrink-0" />
                  <span>{errorMsg || "Upload failed. Please check fields and try again."}</span>
                </div>
              )}

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={formState === "loading" || compressing}
                className="w-full py-3.5 sm:py-4 bg-[#111111] hover:bg-[#C9A84C] text-white hover:text-[#111111] font-bold text-xs sm:text-sm uppercase tracking-[0.16em] rounded-md transition-all shadow-sm disabled:opacity-50 flex items-center justify-center gap-2 min-h-[48px] mt-1"
              >
                {formState === "loading" ? (
                  <>
                    <RefreshCw size={15} className="animate-spin" />
                    <span>Uploading &amp; Saving...</span>
                  </>
                ) : (
                  <>
                    <Upload size={15} />
                    <span>Publish Chair to {category}</span>
                  </>
                )}
              </button>

              <p className="text-[10px] sm:text-[11px] text-stone-400 text-center">
                Image stored on Cloudinary · Live immediately on website
              </p>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// CALLBACKS TAB (Mobile Optimized)
// ─────────────────────────────────────────────────────────────────────────────
interface CallbackRequest {
  _id: string;
  name: string;
  phone: string;
  timeSlot: string;
  category: string;
  status: "pending" | "called";
  createdAt: string;
}

function CallbacksTab() {
  const [callbacks, setCallbacks] = useState<CallbackRequest[]>([]);
  const [loading,   setLoading]   = useState(true);
  const [error,     setError]     = useState("");

  const fetchCallbacks = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/callback");
      if (!res.ok) throw new Error("Failed to fetch");
      const data = await res.json();
      setCallbacks(Array.isArray(data) ? data : []);
    } catch {
      setError("Failed to load callback requests.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchCallbacks(); }, []);

  const toggleStatus = async (id: string, currentStatus: string) => {
    const nextStatus = currentStatus === "pending" ? "called" : "pending";
    try {
      const res = await fetch("/api/callback", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: nextStatus }),
      });
      if (res.ok) {
        setCallbacks((prev) =>
          prev.map((c) => (c._id === id ? { ...c, status: nextStatus as "pending" | "called" } : c))
        );
      }
    } catch {
      alert("Failed to update status");
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-3">
        <RefreshCw size={24} className="animate-spin text-[#C9A84C]" />
        <p className="text-xs font-bold uppercase tracking-wider text-stone-500">
          Loading requests...
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto bg-white border border-[#E8E3DA] rounded-lg p-4 sm:p-8 shadow-sm">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mb-5">
        <div>
          <h2
            className="text-xl sm:text-2xl font-extrabold text-[#111111]"
            style={{ fontFamily: "var(--font-jakarta)" }}
          >
            Callback Requests
          </h2>
          <p className="text-xs text-stone-500 mt-0.5">
            Customer phone consultation leads
          </p>
        </div>
        <button
          onClick={fetchCallbacks}
          className="flex items-center justify-center gap-1.5 px-3.5 py-2 border border-[#E8E3DA] text-xs font-semibold uppercase tracking-wider text-stone-700 hover:text-stone-900 hover:border-stone-400 rounded-md transition-colors"
        >
          <RefreshCw size={13} />
          <span>Refresh List</span>
        </button>
      </div>

      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-md flex items-center gap-2">
          <AlertCircle size={15} />
          <span>{error}</span>
        </div>
      )}

      {callbacks.length === 0 ? (
        <div className="text-center py-14 bg-[#FAF7F2] border border-[#E8E3DA] rounded-lg px-4">
          <p className="text-base font-bold text-stone-800 mb-1" style={{ fontFamily: "var(--font-jakarta)" }}>
            No callback requests found
          </p>
          <p className="text-xs text-stone-500">
            When visitors request a call back on the website, they will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {callbacks.map((c) => (
            <div
              key={c._id}
              className="border border-[#E8E3DA] rounded-lg p-3.5 sm:p-5 hover:border-stone-300 transition-colors flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3.5"
            >
              {/* Details */}
              <div className="space-y-1.5 flex-1 min-w-0 w-full">
                <div className="flex items-center justify-between sm:justify-start gap-2 flex-wrap">
                  <p
                    className="font-bold text-sm sm:text-base text-[#111111]"
                    style={{ fontFamily: "var(--font-jakarta)" }}
                  >
                    {c.name}
                  </p>

                  <span
                    className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                      c.status === "pending"
                        ? "bg-amber-100 text-amber-800 border border-amber-300"
                        : "bg-emerald-100 text-emerald-800 border border-emerald-300"
                    }`}
                  >
                    {c.status}
                  </span>
                </div>

                {/* Direct Dial Link on Mobile */}
                <div>
                  <a
                    href={`tel:${c.phone}`}
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#B8933A] bg-amber-50 hover:bg-amber-100 px-2.5 py-1 rounded border border-amber-200 transition-colors"
                    title="Tap to Call"
                  >
                    <Phone size={11} />
                    <span>{c.phone}</span>
                  </a>
                </div>

                <div className="flex items-center gap-3 text-[11px] sm:text-xs text-stone-500 flex-wrap pt-0.5">
                  <span>Slot: <strong className="text-stone-800">{c.timeSlot}</strong></span>
                  <span>Collection: <strong className="text-stone-800">{c.category}</strong></span>
                  <span>
                    {new Date(c.createdAt).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => toggleStatus(c._id, c.status)}
                className={`w-full sm:w-auto px-4 py-2.5 text-xs font-bold uppercase tracking-wider rounded-md transition-colors min-h-[40px] ${
                  c.status === "pending"
                    ? "bg-emerald-600 hover:bg-emerald-700 text-white"
                    : "bg-stone-200 hover:bg-stone-300 text-stone-800"
                }`}
              >
                {c.status === "pending" ? "✓ Mark Called" : "↩ Set Pending"}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// ADMIN AUTHENTICATION GATE (Mobile Friendly)
// ─────────────────────────────────────────────────────────────────────────────
const ADMIN_PASSWORD = "alok1234";

function AdminLogin({ onLogin }: { onLogin: () => void }) {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    if (password.trim() === ADMIN_PASSWORD) {
      setError(false);
      try {
        localStorage.setItem("tsc_admin_auth", "true");
      } catch {
        // storage fallback
      }
      onLogin();
    } else {
      setError(true);
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] flex flex-col justify-between text-[#111111] px-4 sm:px-6 py-6 sm:py-12">
      {/* Top Header */}
      <div className="max-w-md mx-auto w-full flex items-center justify-between">
        <Link
          href="/"
          className="text-base sm:text-lg font-extrabold tracking-tight text-[#111111] hover:opacity-85 transition-opacity"
          style={{ fontFamily: "var(--font-jakarta)" }}
        >
          The Sitting <span style={{ color: "var(--amber)" }}>Company</span>
        </Link>
        <Link
          href="/"
          className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-stone-600 hover:text-stone-900 border border-[#E8E3DA] bg-white px-3 py-1.5 rounded-md transition-all shadow-sm"
        >
          <ArrowLeft size={13} />
          <span>Store</span>
        </Link>
      </div>

      {/* Center Auth Card */}
      <div className="max-w-md mx-auto w-full my-auto py-6">
        <div className="bg-white border border-[#E8E3DA] rounded-xl sm:rounded-2xl p-6 sm:p-10 shadow-lg relative overflow-hidden">
          {/* Top golden bar */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent" />

          {/* Badge Icon */}
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-[#FAF6EE] border border-[#C9A84C]/30 text-[#C9A84C] flex items-center justify-center mx-auto mb-4 sm:mb-5 shadow-sm">
            <Lock size={22} strokeWidth={2.2} />
          </div>

          <div className="text-center mb-6 sm:mb-7">
            <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#C9A84C] block mb-1">
              Restricted Area
            </span>
            <h1
              className="text-2xl sm:text-3xl font-extrabold text-[#111111] tracking-tight"
              style={{ fontFamily: "var(--font-jakarta)" }}
            >
              Admin Portal
            </h1>
            <p className="text-xs text-stone-500 mt-1.5 leading-relaxed">
              Enter admin password to manage chairs and callbacks on mobile.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#111111] mb-1.5">
                Admin Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError(false);
                  }}
                  placeholder="Enter password..."
                  autoFocus
                  required
                  className={`w-full bg-[#FAF7F2] border text-[#111111] text-[16px] sm:text-sm px-4 py-3 sm:py-3.5 pr-11 rounded-lg outline-none transition-all ${
                    error
                      ? "border-rose-400 focus:border-rose-500 bg-rose-50/40"
                      : "border-[#DDD7CC] focus:border-[#C9A84C] focus:bg-white"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 transition-colors p-1"
                  tabIndex={-1}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2 p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-lg">
                <AlertCircle size={15} className="flex-shrink-0" />
                <span className="font-semibold">Incorrect password. Try again.</span>
              </div>
            )}

            <button
              type="submit"
              disabled={!password.trim() || submitting}
              className="w-full py-3.5 bg-[#111111] hover:bg-[#C9A84C] text-white hover:text-[#111111] font-bold text-xs uppercase tracking-[0.16em] rounded-lg transition-all shadow-md disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2 min-h-[48px] mt-2"
            >
              <span>Unlock Admin Portal</span>
              <span>→</span>
            </button>
          </form>
        </div>
      </div>

      {/* Footer */}
      <div className="max-w-md mx-auto w-full text-center text-[11px] text-stone-400">
        The Sitting Company &middot; Protected Admin Portal
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// MAIN PAGE
// ─────────────────────────────────────────────────────────────────────────────
export default function UploadPage() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [activeTab,       setActiveTab]       = useState<Tab>("upload");
  const [successData,     setSuccessData]     = useState<{ name: string; category: string } | null>(null);

  useEffect(() => {
    try {
      const authed = localStorage.getItem("tsc_admin_auth") === "true";
      setIsAuthenticated(authed);
    } catch {
      setIsAuthenticated(false);
    }
  }, []);

  const handleLogout = () => {
    try {
      localStorage.removeItem("tsc_admin_auth");
    } catch {
      // ignore
    }
    setIsAuthenticated(false);
  };

  const handleUploadSuccess = (name: string, cat: string) => {
    setSuccessData({ name, category: cat });
  };

  const handleUploadAnother = () => {
    setSuccessData(null);
    setActiveTab("upload");
  };

  // Avoid flash before checking sessionStorage
  if (isAuthenticated === null) {
    return (
      <div className="min-h-screen bg-[#FAF7F2] flex items-center justify-center">
        <RefreshCw size={24} className="animate-spin text-[#C9A84C]" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <AdminLogin onLogin={() => setIsAuthenticated(true)} />;
  }

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#111111]">
      {/* ── Editorial Admin Top Nav (Mobile Optimized) ── */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#E8E3DA] py-2.5 sm:py-3.5 px-3 sm:px-6 md:px-12">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <Link
              href="/"
              className="text-base sm:text-lg font-extrabold tracking-tight text-[#111111] hover:opacity-85 transition-opacity truncate"
              style={{ fontFamily: "var(--font-jakarta)" }}
            >
              The Sitting <span style={{ color: "var(--amber)" }}>Company</span>
            </Link>
            <span className="hidden xs:inline-block text-[9px] sm:text-[10px] font-bold uppercase tracking-wider bg-[#F5F0E8] text-[#7A7269] border border-[#E2DDD2] px-1.5 sm:px-2 py-0.5 rounded flex-shrink-0">
              Admin
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2.5 flex-shrink-0">
            <button
              onClick={handleLogout}
              className="flex items-center gap-1 sm:gap-1.5 text-xs font-bold uppercase tracking-wider text-rose-600 hover:text-rose-700 border border-rose-200 hover:border-rose-300 bg-rose-50/50 hover:bg-rose-50 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-md transition-all"
              title="Lock Admin Portal"
            >
              <LogOut size={13} />
              <span className="hidden sm:inline">Log Out</span>
            </button>

            <Link
              href="/"
              className="flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-stone-600 hover:text-stone-900 border border-[#E8E3DA] hover:border-stone-400 bg-white px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-md transition-all shadow-sm"
            >
              <ArrowLeft size={13} />
              <span className="hidden xs:inline">Store</span>
            </Link>
          </div>
        </div>
      </header>

      {/* ── Main Container (Padded for mobile touch) ── */}
      <main className="pt-20 sm:pt-28 pb-16 sm:pb-20 px-3.5 sm:px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-6 sm:mb-8">
            <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] text-[#C9A84C] block mb-1.5">
              Administration · Product Management
            </span>
            <h1
              className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-[#111111] tracking-tight mb-1"
              style={{ fontFamily: "var(--font-jakarta)" }}
            >
              Catalogue <span className="italic font-light text-stone-500">Control</span>
            </h1>
            <p className="text-[11px] sm:text-xs text-stone-500 mt-1">
              Cloudinary image storage · MongoDB Atlas database
            </p>
          </div>

          {/* Tab Switcher (Segmented Control — Responsive on all screens) */}
          <div className="flex justify-center mb-6 sm:mb-10">
            <div className="bg-[#EFEAE1] p-1 sm:p-1.5 rounded-lg border border-[#E2DDD3] grid grid-cols-4 gap-1 w-full max-w-2xl">
              {([
                { key: "upload", label: "Upload", labelFull: "Upload Chair", icon: <Plus size={14} /> },
                { key: "import", label: "Import", labelFull: "Bulk Import", icon: <FileSpreadsheet size={14} /> },
                { key: "manage", label: "Manage", labelFull: "Manage", icon: <Layers size={14} /> },
                { key: "callbacks", label: "Calls", labelFull: "Callbacks", icon: <PhoneCall size={14} /> },
              ] as const).map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => { setActiveTab(tab.key as Tab); setSuccessData(null); }}
                  className={`flex items-center justify-center gap-1 sm:gap-1.5 py-2.5 px-1.5 sm:px-3 rounded-md text-[10px] sm:text-xs font-bold uppercase tracking-wider transition-all min-h-[40px] whitespace-nowrap ${
                    activeTab === tab.key
                      ? "bg-[#111111] text-white shadow-sm"
                      : "text-stone-600 hover:text-stone-900"
                  }`}
                >
                  {tab.icon}
                  <span className="sm:hidden">{tab.label}</span>
                  <span className="hidden sm:inline">{tab.labelFull}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Success Screen */}
          {successData && activeTab === "upload" ? (
            <div className="flex items-center justify-center py-8 sm:py-12">
              <div className="text-center max-w-md mx-auto bg-white border border-[#E8E3DA] p-6 sm:p-8 rounded-lg shadow-sm w-full">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto mb-4 sm:mb-5">
                  <CheckCircle2 size={30} />
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#C9A84C] block mb-1">
                  Product Published
                </span>
                <h2
                  className="text-xl sm:text-2xl font-extrabold text-[#111111] mb-2"
                  style={{ fontFamily: "var(--font-jakarta)" }}
                >
                  &ldquo;{successData.name}&rdquo;
                </h2>
                <p className="text-xs text-stone-600 mb-6">
                  Published to <strong className="text-stone-900">{successData.category}</strong> and now live on the live storefront.
                </p>

                <div className="flex flex-col sm:flex-row flex-wrap gap-2 justify-center">
                  <Link
                    href={`/category/${CATEGORIES.find((c) => c.name === successData.category)?.id || "folding-chairs"}`}
                    target="_blank"
                    className="w-full sm:w-auto px-5 py-3 text-xs font-bold uppercase tracking-wider text-amber-900 bg-[#FAF4E6] border border-[#C9A84C]/60 hover:bg-[#C9A84C] hover:text-white rounded-md transition-all text-center flex items-center justify-center gap-1.5 min-h-[44px]"
                  >
                    <span>View in Store</span>
                    <ExternalLink size={13} />
                  </Link>
                  <button
                    onClick={handleUploadAnother}
                    className="w-full sm:w-auto px-5 py-3 text-xs font-bold uppercase tracking-wider text-white bg-[#111111] hover:bg-[#C9A84C] hover:text-[#111111] rounded-md transition-all min-h-[44px]"
                  >
                    Upload Another
                  </button>
                  <button
                    onClick={() => setActiveTab("manage")}
                    className="w-full sm:w-auto px-5 py-3 text-xs font-bold uppercase tracking-wider text-stone-700 bg-white border border-[#E8E3DA] hover:border-stone-400 rounded-md transition-all min-h-[44px]"
                  >
                    View All Chairs
                  </button>
                  <Link
                    href="/"
                    className="w-full sm:w-auto px-5 py-3 text-xs font-bold uppercase tracking-wider text-stone-600 hover:text-stone-900 border border-[#E8E3DA] rounded-md transition-all text-center flex items-center justify-center min-h-[44px]"
                  >
                    Store Home
                  </Link>
                </div>
              </div>
            </div>
          ) : activeTab === "upload" ? (
            <UploadForm onSuccess={handleUploadSuccess} />
          ) : activeTab === "import" ? (
            <BulkImportTab compressImage={compressImage} />
          ) : activeTab === "manage" ? (
            <ManageTab />
          ) : (
            <CallbacksTab />
          )}
        </div>
      </main>
    </div>
  );
}
