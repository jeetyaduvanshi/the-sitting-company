export interface ParsedChairRow {
  tempId: string;
  selected: boolean;
  name: string;
  category: string;
  description: string;
  price: string;
  bulkPrice: string;
  minBulkQty: string;
  amazonLink: string;
  flipkartLink: string;
  imageUrl: string;
  tag: string;
}

const CATEGORY_LIST = [
  "Office Chairs",
  "Visitor & Conference Chairs",
  "Folding Chairs",
  "Boss Chairs",
  "Ergonomic Chairs",
  "Bar Stools",
  "Gaming Chairs",
] as const;

export function guessCategory(title: string, description = ""): string {
  const text = `${title} ${description}`.toLowerCase();
  if (/\b(fold(ing|able)|portable|picnic|event|banquet)\b/.test(text)) return "Folding Chairs";
  if (/\b(bar\s*stool|counter\s*stool|kitchen\s*stool|high\s*stool|stool)\b/.test(text)) return "Bar Stools";
  if (/\b(gaming|gamer|esport|racing\s*chair)\b/.test(text)) return "Gaming Chairs";
  if (/\b(boss|director|ceo|president|executive\s*high|revolving\s*leather)\b/.test(text)) return "Boss Chairs";
  if (/\b(visitor|conference|guest|reception|waiting|meeting)\b/.test(text)) return "Visitor & Conference Chairs";
  if (/\b(ergonomic|lumbar|mesh|headrest|posture|orthopedic)\b/.test(text)) return "Ergonomic Chairs";
  return "Office Chairs";
}

function normalizeHeader(h: string): string {
  return h
    .replace(/^\uFEFF/, "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
}

function detectDelimiter(text: string): "\t" | "," {
  const firstLine = text.split(/\r?\n/, 1)[0] ?? "";
  const tabs = (firstLine.match(/\t/g) ?? []).length;
  const commas = (firstLine.match(/,/g) ?? []).length;
  return tabs >= commas && tabs > 0 ? "\t" : ",";
}

/**
 * Lightweight RFC-4180 CSV/TSV parser supporting quoted fields,
 * escaped quotes (""), and embedded newlines/commas.
 */
export function parseDelimitedText(raw: string): string[][] {
  const text = raw.replace(/^\uFEFF/, "");
  const delimiter = detectDelimiter(text);
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
      continue;
    }

    if (ch === '"' && field === "") {
      inQuotes = true;
    } else if (ch === delimiter) {
      row.push(field.trim());
      field = "";
    } else if (ch === "\r" && next === "\n") {
      row.push(field.trim());
      if (row.some((cell) => cell !== "")) rows.push(row);
      row = [];
      field = "";
      i++;
    } else if (ch === "\n" || ch === "\r") {
      row.push(field.trim());
      if (row.some((cell) => cell !== "")) rows.push(row);
      row = [];
      field = "";
    } else {
      field += ch;
    }
  }

  if (field !== "" || row.length > 0) {
    row.push(field.trim());
    if (row.some((cell) => cell !== "")) rows.push(row);
  }

  return rows;
}

function getField(record: Record<string, string>, candidates: string[]): string {
  for (const key of candidates) {
    const val = record[key];
    if (val && val.trim() !== "") return val.trim();
  }
  return "";
}

function formatPrice(raw: string): string {
  const cleaned = raw.trim();
  if (!cleaned) return "";
  if (cleaned.startsWith("₹")) return cleaned;
  const num = Number(cleaned.replace(/[^0-9.]/g, ""));
  if (!Number.isFinite(num) || num <= 0) return cleaned;
  return `₹${Math.round(num).toLocaleString("en-IN")}`;
}

function extractAmazonLink(record: Record<string, string>): string {
  const explicit = getField(record, [
    "amazonlink",
    "amazon_link",
    "amazon_url",
    "amazonurl",
    "product_url",
    "listing_url",
    "url",
  ]);
  if (explicit && /^https?:\/\//i.test(explicit)) return explicit;

  // Check ASIN fields from Amazon Seller Central reports
  const asinCandidate = getField(record, ["asin1", "asin", "item_asin", "child_asin"]);
  if (asinCandidate && /^[A-Z0-9]{10}$/i.test(asinCandidate)) {
    return `https://www.amazon.in/dp/${asinCandidate.toUpperCase()}`;
  }

  const productId = getField(record, ["product_id", "external_product_id"]);
  if (productId && /^B0[A-Z0-9]{8}$/i.test(productId)) {
    return `https://www.amazon.in/dp/${productId.toUpperCase()}`;
  }

  return "";
}

function extractDescription(record: Record<string, string>): string {
  const direct = getField(record, [
    "item_description",
    "product_description",
    "description",
    "desc",
    "item_desc",
  ]);
  if (direct) {
    // Strip basic HTML tags Amazon reports sometimes contain
    return direct.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  }

  // Fallback: combine Amazon bullet points if present
  const bullets = [
    record["bullet_point1"],
    record["bullet_point2"],
    record["bullet_point3"],
    record["bullet_point4"],
    record["bullet_point5"],
  ]
    .filter((b): b is string => Boolean(b && b.trim()))
    .map((b) => b.trim());

  if (bullets.length > 0) return bullets.slice(0, 3).join(". ");
  return "";
}

function extractImageUrl(record: Record<string, string>): string {
  const raw = getField(record, [
    "main_image_url",
    "main_product_image_locator",
    "main_offer_image_locator",
    "image_url",
    "image",
    "img_url",
    "other_image_url1",
    "swatch_image_url",
  ]);
  return raw && /^https?:\/\//i.test(raw) ? raw : "";
}

function normalizeCategory(raw: string, title: string, description: string): string {
  const trimmed = raw.trim().toLowerCase();
  if (trimmed) {
    const exact = CATEGORY_LIST.find((c) => c.toLowerCase() === trimmed);
    if (exact) return exact;
    return guessCategory(raw, title);
  }
  return guessCategory(title, description);
}

function extractPrice(record: Record<string, string>): string {
  const exactCandidates = [
    "price",
    "standard_price",
    "our_price",
    "your_price",
    "list_price",
    "mrp",
    "maximum_retail_price",
    "maximum_retail_price_value",
    "list_price_value",
    "your_price_inr",
  ];
  const exact = getField(record, exactCandidates);
  if (exact) return formatPrice(exact);

  // Amazon's new Category Listings Report uses long nested headers like:
  // purchasable_offer[marketplace_id=...][our_price][0][schedule][0][value_with_tax]
  const priorityPatterns = [
    /our_price.*value/,
    /your_price/,
    /standard_price/,
    /list_price.*value/,
    /maximum_retail_price.*value/,
    /value_with_tax/,
    /\bprice\b/,
  ];

  for (const pattern of priorityPatterns) {
    for (const [key, val] of Object.entries(record)) {
      if (!val || !val.trim()) continue;
      if (pattern.test(key)) {
        const numeric = Number(val.replace(/[^0-9.]/g, ""));
        if (Number.isFinite(numeric) && numeric > 0) {
          return formatPrice(val);
        }
      }
    }
  }

  return "";
}

/**
 * Parses an Amazon Seller Central CSV/TSV/TXT report (or custom CSV)
 * into editable chair rows ready for bulk import.
 */
export function parseChairsCsv(content: string): ParsedChairRow[] {
  const matrix = parseDelimitedText(content);
  if (matrix.length < 2) return [];

  // Amazon Category Listings Reports sometimes have 1-2 metadata lines above the header row.
  // Pick the first row within the top 5 rows that contains a recognizable title/sku/asin header.
  let headerRowIdx = 0;
  for (let i = 0; i < Math.min(matrix.length, 5); i++) {
    const normalized = matrix[i].map(normalizeHeader);
    if (
      normalized.some((h) =>
        [
          "item_name",
          "title",
          "product_name",
          "name",
          "asin1",
          "asin",
          "seller_sku",
        ].includes(h)
      )
    ) {
      headerRowIdx = i;
      break;
    }
  }

  const headers = matrix[headerRowIdx].map(normalizeHeader);
  const parsed: ParsedChairRow[] = [];

  for (let i = headerRowIdx + 1; i < matrix.length; i++) {
    const row = matrix[i];
    const record: Record<string, string> = {};
    for (let j = 0; j < headers.length; j++) {
      if (headers[j]) {
        record[headers[j]] = row[j] ?? "";
      }
    }

    const name = getField(record, ["item_name", "title", "product_name", "name"]);
    if (!name) continue;

    // Skip Amazon Category Listings template instruction rows
    if (/^(item name|product name|example:|required|optional)/i.test(name)) continue;

    const description = extractDescription(record);
    const price = extractPrice(record);
    const amazonLink = extractAmazonLink(record);
    const flipkartLink = getField(record, [
      "flipkartlink",
      "flipkart_link",
      "flipkart_url",
      "flipkarturl",
    ]);
    const imageUrl = extractImageUrl(record);
    const rawCat = getField(record, ["category", "chair_category"]);
    const tag = getField(record, ["tag", "badge"]).toUpperCase();

    parsed.push({
      tempId: `import-${i}-${Date.now()}`,
      selected: true,
      name,
      category: normalizeCategory(rawCat, name, description),
      description,
      price,
      bulkPrice: formatPrice(getField(record, ["bulk_price", "wholesale_price", "wholesale_rate"])),
      minBulkQty: getField(record, ["min_bulk_qty", "min_qty", "moq"]) || "6",
      amazonLink,
      flipkartLink: flipkartLink && /^https?:\/\//i.test(flipkartLink) ? flipkartLink : "",
      imageUrl,
      tag: ["SIGNATURE", "BESTSELLER", "LIMITED EDITION", "NEW ARRIVAL", "EXCLUSIVE"].includes(tag)
        ? tag
        : "",
    });
  }

  return parsed;
}

export const SAMPLE_CSV_CONTENT = `name,category,description,price,amazon_link,flipkart_link,image_url,tag
"Ergonomic High-Back Mesh Chair","Ergonomic Chairs","Breathable mesh backrest with adjustable lumbar support, headrest and 3D armrests.","₹8,499","https://www.amazon.in/dp/B0EXAMPLE1","https://www.flipkart.com/example","","BESTSELLER"
"Executive Folding Chair","Folding Chairs","Heavy-duty padded folding chair with powder-coated steel frame for offices and events.","₹1,899","https://www.amazon.in/dp/B0EXAMPLE2","","","NEW ARRIVAL"`;
