"use client";

import { useState, useRef, ChangeEvent, DragEvent } from "react";
import {
  FileSpreadsheet,
  Upload,
  Download,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Image as ImageIcon,
  Trash2,
} from "lucide-react";
import {
  parseChairsCsv,
  SAMPLE_CSV_CONTENT,
  type ParsedChairRow,
} from "@/lib/csvParser";

const CATEGORIES = [
  "Office Chairs",
  "Visitor & Conference Chairs",
  "Folding Chairs",
  "Boss Chairs",
  "Ergonomic Chairs",
  "Bar Stools",
  "Gaming Chairs",
];

type RowStatus = "idle" | "uploading" | "success" | "error";

interface ImportRowState extends ParsedChairRow {
  localFile?: File;
  localPreview?: string;
  status: RowStatus;
  error?: string;
}

export default function BulkImportTab({
  compressImage,
  onImported,
}: {
  compressImage: (file: File) => Promise<File>;
  onImported?: () => void;
}) {
  const [rows, setRows] = useState<ImportRowState[]>([]);
  const [fileName, setFileName] = useState("");
  const [parseError, setParseError] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [importing, setImporting] = useState(false);
  const [bulkCategory, setBulkCategory] = useState("");
  const [progress, setProgress] = useState<{ done: number; total: number }>({
    done: 0,
    total: 0,
  });
  const fileInputRef = useRef<HTMLInputElement>(null);

  const loadCsvFile = async (file: File) => {
    setParseError("");
    const ext = file.name.toLowerCase();
    if (ext.endsWith(".xlsx") || ext.endsWith(".xlsm") || ext.endsWith(".xls")) {
      setParseError(
        "Excel files (.xlsx/.xlsm) need to be saved as CSV first: open in Excel or Google Sheets → File → Save As / Download → CSV (.csv)."
      );
      return;
    }

    try {
      const text = await file.text();
      const parsed = parseChairsCsv(text);
      if (parsed.length === 0) {
        setParseError(
          "No chairs found in this file. Make sure it has columns like item-name / name, price, asin / amazon_link, and description."
        );
        return;
      }
      setFileName(file.name);
      setRows(parsed.map((r) => ({ ...r, status: "idle" })));
      setProgress({ done: 0, total: 0 });
    } catch {
      setParseError("Could not read this file. Please try exporting as UTF-8 CSV.");
    }
  };

  const onFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) void loadCsvFile(file);
    e.target.value = "";
  };

  const onDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) void loadCsvFile(file);
  };

  const downloadSampleCsv = () => {
    const blob = new Blob([SAMPLE_CSV_CONTENT], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "the-sitting-company-sample.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const updateRow = (tempId: string, patch: Partial<ImportRowState>) => {
    setRows((prev) =>
      prev.map((r) => (r.tempId === tempId ? { ...r, ...patch } : r))
    );
  };

  const removeRow = (tempId: string) => {
    setRows((prev) => {
      const target = prev.find((r) => r.tempId === tempId);
      if (target?.localPreview) URL.revokeObjectURL(target.localPreview);
      return prev.filter((r) => r.tempId !== tempId);
    });
  };

  const handleRowPhoto = async (tempId: string, file: File) => {
    try {
      const processed = await compressImage(file);
      const preview = URL.createObjectURL(processed);
      setRows((prev) =>
        prev.map((r) => {
          if (r.tempId !== tempId) return r;
          if (r.localPreview) URL.revokeObjectURL(r.localPreview);
          return {
            ...r,
            localFile: processed,
            localPreview: preview,
            error: undefined,
            status: r.status === "error" ? "idle" : r.status,
          };
        })
      );
    } catch {
      updateRow(tempId, {
        status: "error",
        error: "Could not process photo. Try JPG/PNG.",
      });
    }
  };

  const applyBulkCategory = () => {
    if (!bulkCategory) return;
    setRows((prev) =>
      prev.map((r) =>
        r.selected && r.status !== "success" ? { ...r, category: bulkCategory } : r
      )
    );
  };

  const toggleSelectAll = (checked: boolean) => {
    setRows((prev) =>
      prev.map((r) => (r.status === "success" ? r : { ...r, selected: checked }))
    );
  };

  const selectedPendingRows = rows.filter((r) => r.selected && r.status !== "success");
  const successCount = rows.filter((r) => r.status === "success").length;

  const handleImportAll = async () => {
    const queue = rows.filter((r) => r.selected && r.status !== "success");
    if (queue.length === 0) return;

    setImporting(true);
    setProgress({ done: 0, total: queue.length });
    let completed = 0;

    for (const row of queue) {
      // Validate required fields before hitting server (price is optional — Amazon/Flipkart shows live price)
      if (!row.name.trim() || !row.category.trim()) {
        updateRow(row.tempId, {
          status: "error",
          error: "Chair name and category are required.",
        });
        completed++;
        setProgress({ done: completed, total: queue.length });
        continue;
      }

      const description = row.description.trim() || `${row.name.trim()} by The Sitting Company.`;
      if (!row.localFile && !row.imageUrl.trim()) {
        updateRow(row.tempId, {
          status: "error",
          error: "Missing image — paste an Image URL or pick a photo.",
        });
        completed++;
        setProgress({ done: completed, total: queue.length });
        continue;
      }

      updateRow(row.tempId, { status: "uploading", error: undefined });

      try {
        const fd = new FormData();
        fd.append("name", row.name.trim());
        fd.append("category", row.category.trim());
        fd.append("description", description);
        fd.append("price", row.price.trim());
        if (row.bulkPrice.trim())  fd.append("bulkPrice", row.bulkPrice.trim());
        if (row.minBulkQty.trim()) fd.append("minBulkQty", row.minBulkQty.trim());
        if (row.tag) fd.append("tag", row.tag);

        if (row.localFile) {
          fd.append("image", row.localFile);
        } else {
          fd.append("imageUrl", row.imageUrl.trim());
        }

        const res = await fetch("/api/upload-chair", { method: "POST", body: fd });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Upload failed");

        updateRow(row.tempId, { status: "success", selected: false, error: undefined });
      } catch (err: unknown) {
        updateRow(row.tempId, {
          status: "error",
          error: err instanceof Error ? err.message : "Upload failed",
        });
      }

      completed++;
      setProgress({ done: completed, total: queue.length });
    }

    setImporting(false);
    if (onImported) onImported();
  };

  return (
    <div className="max-w-5xl mx-auto space-y-5">
      {/* Header & Instructions */}
      <div className="bg-white border border-[#E8E3DA] rounded-xl p-4 sm:p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4">
          <div>
            <h2
              className="text-xl sm:text-2xl font-extrabold text-[#111111]"
              style={{ fontFamily: "var(--font-jakarta)" }}
            >
              Amazon / CSV Bulk Import
            </h2>
            <p className="text-xs text-stone-500 mt-0.5">
              Import multiple chairs at once from Amazon Seller Central report (`.csv`, `.tsv`, `.txt`)
            </p>
          </div>
          <button
            type="button"
            onClick={downloadSampleCsv}
            className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#111111] bg-[#FAF7F2] hover:bg-[#EFEAE1] border border-[#DDD7CC] px-3.5 py-2 rounded-md transition-colors"
          >
            <Download size={13} />
            <span>Sample CSV</span>
          </button>
        </div>

        {/* File Dropzone */}
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={onDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-lg p-6 sm:p-8 text-center cursor-pointer transition-all ${
            isDragging
              ? "border-[#111111] bg-[#FAF6EE]"
              : "border-[#DDD7CC] hover:border-[#C9A84C] bg-[#FAF7F2]"
          }`}
        >
          <div className="w-12 h-12 rounded-full bg-white border border-[#E8E3DA] shadow-sm text-[#C9A84C] flex items-center justify-center mx-auto mb-3">
            <FileSpreadsheet size={22} />
          </div>
          <p
            className="text-sm sm:text-base font-bold text-[#111111]"
            style={{ fontFamily: "var(--font-jakarta)" }}
          >
            {fileName ? `Loaded: ${fileName}` : "Tap or drop Amazon report (.csv / .tsv / .txt)"}
          </p>
          <p className="text-[11px] text-stone-500 mt-1">
            Auto-reads Title, Description, Price, ASIN → Amazon Link &amp; Main Image URL
          </p>
          <p className="text-[10px] text-stone-400 mt-1.5">
            Tip: If your Amazon Category Listings Report is <strong>.xlsm / .xlsx</strong>, open it in Excel or Google Sheets → <strong>Save As CSV</strong>
          </p>
          <input
            ref={fileInputRef}
            type="file"
            accept=".csv,.tsv,.txt,text/csv,text/tab-separated-values,text/plain"
            className="hidden"
            onChange={onFileChange}
          />
        </div>

        {parseError && (
          <div className="mt-4 flex items-start gap-2 p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-md">
            <AlertCircle size={15} className="flex-shrink-0 mt-0.5" />
            <span>{parseError}</span>
          </div>
        )}
      </div>

      {/* Preview & Bulk Action Bar */}
      {rows.length > 0 && (
        <>
          <div className="bg-white border border-[#E8E3DA] rounded-xl p-4 shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 sticky top-16 z-30">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <label className="inline-flex items-center gap-2 font-bold text-[#111111] cursor-pointer">
                <input
                  type="checkbox"
                  checked={
                    rows.some((r) => r.status !== "success") &&
                    rows.every((r) => r.status === "success" || r.selected)
                  }
                  onChange={(e) => toggleSelectAll(e.target.checked)}
                  className="w-4 h-4 accent-[#111111]"
                />
                <span>
                  {selectedPendingRows.length} selected
                </span>
              </label>
              {successCount > 0 && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-50 border border-emerald-200 text-emerald-700 font-bold">
                  <CheckCircle2 size={12} /> {successCount} imported
                </span>
              )}
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
              {/* Bulk category setter */}
              <div className="flex items-center gap-1.5">
                <select
                  value={bulkCategory}
                  onChange={(e) => setBulkCategory(e.target.value)}
                  className="bg-[#FAF7F2] border border-[#DDD7CC] text-xs font-medium text-stone-800 px-2.5 py-2 rounded-md outline-none focus:border-[#C9A84C]"
                >
                  <option value="">Bulk set category...</option>
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={applyBulkCategory}
                  disabled={!bulkCategory}
                  className="px-2.5 py-2 text-xs font-bold border border-[#DDD7CC] rounded-md bg-white hover:border-[#111111] disabled:opacity-40"
                >
                  Apply
                </button>
              </div>

              <button
                type="button"
                onClick={handleImportAll}
                disabled={importing || selectedPendingRows.length === 0}
                className="flex items-center justify-center gap-2 px-5 py-2.5 bg-[#111111] hover:bg-[#C9A84C] text-white hover:text-[#111111] text-xs font-bold uppercase tracking-wider rounded-md transition-all disabled:opacity-40 min-h-[42px]"
              >
                {importing ? (
                  <>
                    <RefreshCw size={14} className="animate-spin" />
                    <span>
                      Importing {progress.done}/{progress.total}...
                    </span>
                  </>
                ) : (
                  <>
                    <Upload size={14} />
                    <span>Import {selectedPendingRows.length} Chairs</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Progress Bar */}
          {progress.total > 0 && (
            <div className="w-full h-2 bg-[#E8E3DA] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#C9A84C] transition-all duration-300"
                style={{ width: `${Math.round((progress.done / progress.total) * 100)}%` }}
              />
            </div>
          )}

          {/* Editable Row Cards */}
          <div className="space-y-3">
            {rows.map((row) => {
              const previewSrc = row.localPreview || row.imageUrl;
              const isDone = row.status === "success";
              const isUploading = row.status === "uploading";

              return (
                <div
                  key={row.tempId}
                  className={`bg-white border rounded-xl p-4 shadow-sm transition-all ${
                    isDone
                      ? "border-emerald-300 bg-emerald-50/30"
                      : row.status === "error"
                      ? "border-rose-300 bg-rose-50/20"
                      : "border-[#E8E3DA]"
                  }`}
                >
                  <div className="flex flex-col lg:flex-row gap-4">
                    {/* Left: Checkbox + Image preview/picker */}
                    <div className="flex items-start gap-3 flex-shrink-0">
                      <input
                        type="checkbox"
                        checked={row.selected}
                        disabled={isDone || isUploading}
                        onChange={(e) =>
                          updateRow(row.tempId, { selected: e.target.checked })
                        }
                        className="mt-2 w-4 h-4 accent-[#111111]"
                      />

                      <div className="flex flex-col items-center gap-1.5 w-24">
                        <div className="relative w-24 h-24 rounded-lg border border-[#E8E3DA] bg-[#FAF7F2] overflow-hidden flex items-center justify-center">
                          {previewSrc ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={previewSrc}
                              alt={row.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <ImageIcon size={22} className="text-stone-400" />
                          )}
                          {isUploading && (
                            <div className="absolute inset-0 bg-black/45 flex items-center justify-center">
                              <RefreshCw size={18} className="animate-spin text-white" />
                            </div>
                          )}
                          {isDone && (
                            <div className="absolute inset-0 bg-emerald-600/75 flex items-center justify-center text-white">
                              <CheckCircle2 size={24} />
                            </div>
                          )}
                        </div>
                        {!isDone && (
                          <label className="w-full text-center text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded border border-[#DDD7CC] bg-white hover:border-[#C9A84C] cursor-pointer text-stone-700">
                            {row.localFile ? "Change" : "Pick Photo"}
                            <input
                              type="file"
                              accept="image/jpeg,image/png,image/webp,image/heic,image/heif,.heic,.heif"
                              className="hidden"
                              onChange={(e) => {
                                const f = e.target.files?.[0];
                                if (f) void handleRowPhoto(row.tempId, f);
                                e.target.value = "";
                              }}
                            />
                          </label>
                        )}
                      </div>
                    </div>

                    {/* Right: Editable Fields */}
                    <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 min-w-0">
                      <div className="sm:col-span-2">
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-0.5">
                          Chair Name *
                        </label>
                        <input
                          type="text"
                          disabled={isDone}
                          value={row.name}
                          onChange={(e) => updateRow(row.tempId, { name: e.target.value })}
                          className="w-full bg-[#FAF7F2] border border-[#DDD7CC] focus:border-[#C9A84C] text-[16px] sm:text-xs px-2.5 py-2 rounded outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-0.5">
                          Category *
                        </label>
                        <select
                          disabled={isDone}
                          value={row.category}
                          onChange={(e) =>
                            updateRow(row.tempId, { category: e.target.value })
                          }
                          className="w-full bg-[#FAF7F2] border border-[#DDD7CC] focus:border-[#C9A84C] text-[16px] sm:text-xs px-2.5 py-2 rounded outline-none"
                        >
                          {CATEGORIES.map((c) => (
                            <option key={c} value={c}>
                              {c}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-0.5">
                          Price <span className="font-normal">(optional)</span>
                        </label>
                        <input
                          type="text"
                          disabled={isDone}
                          value={row.price}
                          onChange={(e) => updateRow(row.tempId, { price: e.target.value })}
                          placeholder="₹8,499"
                          className="w-full bg-[#FAF7F2] border border-[#DDD7CC] focus:border-[#C9A84C] text-[16px] sm:text-xs px-2.5 py-2 rounded outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-[#7C5E14] mb-0.5">
                          Wholesale Price <span className="font-normal text-stone-400">(optional)</span>
                        </label>
                        <input
                          type="text"
                          disabled={isDone}
                          value={row.bulkPrice}
                          onChange={(e) =>
                            updateRow(row.tempId, { bulkPrice: e.target.value })
                          }
                          placeholder="₹6,999"
                          className="w-full bg-[#FAF5E8] border border-[#E2D3AA] focus:border-[#C9A84C] text-[16px] sm:text-xs px-2.5 py-2 rounded outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-[#7C5E14] mb-0.5">
                          Min. Bulk Qty
                        </label>
                        <input
                          type="number"
                          min="2"
                          disabled={isDone}
                          value={row.minBulkQty}
                          onChange={(e) =>
                            updateRow(row.tempId, { minBulkQty: e.target.value })
                          }
                          placeholder="6"
                          className="w-full bg-[#FAF5E8] border border-[#E2D3AA] focus:border-[#C9A84C] text-[16px] sm:text-xs px-2.5 py-2 rounded outline-none"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-0.5">
                          Image URL <span className="font-normal">(auto-filled or paste from Amazon)</span>
                        </label>
                        <input
                          type="url"
                          disabled={isDone}
                          value={row.imageUrl}
                          onChange={(e) =>
                            updateRow(row.tempId, {
                              imageUrl: e.target.value,
                              error: undefined,
                              status: row.status === "error" ? "idle" : row.status,
                            })
                          }
                          placeholder="https://m.media-amazon.com/images/..."
                          className="w-full bg-[#FAF7F2] border border-[#DDD7CC] focus:border-[#C9A84C] text-[16px] sm:text-xs px-2.5 py-2 rounded outline-none"
                        />
                      </div>

                      <div className="sm:col-span-2 lg:col-span-3">
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-0.5">
                          Description
                        </label>
                        <input
                          type="text"
                          disabled={isDone}
                          value={row.description}
                          onChange={(e) =>
                            updateRow(row.tempId, { description: e.target.value })
                          }
                          placeholder="Chair features, material, ergonomics..."
                          className="w-full bg-[#FAF7F2] border border-[#DDD7CC] focus:border-[#C9A84C] text-[16px] sm:text-xs px-2.5 py-2 rounded outline-none"
                        />
                      </div>

                      {/* Error / Done / Delete row */}
                      <div className="sm:col-span-2 lg:col-span-3 flex items-center justify-between gap-2 pt-1">
                        <div className="text-xs min-w-0">
                          {row.status === "error" && row.error && (
                            <span className="inline-flex items-center gap-1.5 text-rose-700 font-semibold">
                              <AlertCircle size={13} className="flex-shrink-0" />
                              <span>{row.error}</span>
                            </span>
                          )}
                          {isDone && (
                            <span className="inline-flex items-center gap-1.5 text-emerald-700 font-bold">
                              <CheckCircle2 size={13} /> Published live!
                            </span>
                          )}
                        </div>
                        {!isDone && !isUploading && (
                          <button
                            type="button"
                            onClick={() => removeRow(row.tempId)}
                            className="inline-flex items-center gap-1 text-[11px] font-bold text-stone-500 hover:text-rose-600 px-2 py-1"
                          >
                            <Trash2 size={13} />
                            Remove
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
