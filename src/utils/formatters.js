export const formatINR = (val) =>
  val == null || Number.isNaN(val)
    ? "₹0.00"
    : new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 2
      }).format(val);

export function normalizeSearchStr(val = "") {
  return String(val)
    .toLowerCase()
    .replace(/(\d),(\d)/g, "$1.$2")
    .replace(/(\d)\s*([gx])\s*(\d)/g, "$1$2$3")
    .trim();
}

export function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function tokenMatch(haystack, needle) {
  if (!haystack || !needle) return false;
  if (/^\d/.test(needle)) {
    return new RegExp(`(?:^|[^\\d])${escapeRegExp(needle)}`).test(haystack);
  }
  return haystack.includes(needle);
}

export function matchesProductQuery(product, query) {
  const norm = normalizeSearchStr(query);
  if (!norm) return true;
  if (product?.partNo && normalizeSearchStr(product.partNo).includes(norm)) return true;
  return [
    product?.title,
    product?.core,
    product?.subtitle,
    product?.productGroup,
    product?.make,
    product?.makeGroup
  ].some((field) => (field ? tokenMatch(normalizeSearchStr(field), norm) : false));
}

export const resizeImageToWebP = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error(`Could not read ${file.name}.`));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error(`${file.name} is not a readable image.`));
      img.onload = () => {
        const scale = Math.min(1, 600 / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error(`Could not process ${file.name}.`));
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL("image/webp", 0.82);
        if (!dataUrl.startsWith("data:image/")) {
          reject(new Error(`Could not optimize ${file.name}.`));
          return;
        }
        resolve(dataUrl);
      };
      img.src = String(reader.result || "");
    };
    reader.readAsDataURL(file);
  });

export const resizeImageToPng = (file, onDone) => {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    const result = e.target?.result;
    if (typeof result !== "string") return;
    const img = new Image();
    img.onload = () => {
      let { width, height } = img;
      if (width > 480 || height > 480) {
        const ratio = Math.min(480 / width, 480 / height);
        width = Math.round(width * ratio);
        height = Math.round(height * ratio);
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        canvas.getContext("2d").drawImage(img, 0, 0, width, height);
        onDone(canvas.toDataURL("image/png", 0.88));
      } else {
        onDone(result);
      }
    };
    img.onerror = () => onDone(result);
    img.src = result;
  };
  reader.readAsDataURL(file);
};

export const csvEscape = (val) => {
  const s = val == null ? "" : String(val);
  return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

export const rowsToCsv = (headers, rows) => {
  const lines = [headers.map(csvEscape).join(",")];
  rows.forEach((row) => {
    lines.push(headers.map((col) => csvEscape(row[col])).join(","));
  });
  return "\uFEFF" + lines.join("\r\n");
};

export const downloadCsv = (filename, csvContent) => {
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

export const parseCsv = (csvText) => {
  const clean = csvText.replace(/^\uFEFF/, "");
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;
  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    if (inQuotes) {
      if (ch === '"' && clean[i + 1] === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      row.push(field);
      field = "";
    } else if (ch === "\r") {
      if (clean[i + 1] === "\n") i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else if (ch === "\n") {
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else {
      field += ch;
    }
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  if (rows.length < 2) return [];
  const headers = rows[0].map((h) => h.trim());
  return rows
    .slice(1)
    .filter((r) => r.some((cell) => String(cell).trim() !== ""))
    .map((r) => {
      const obj = {};
      headers.forEach((h, idx) => {
        obj[h] = r[idx] !== undefined ? r[idx].trim() : "";
      });
      return obj;
    });
};

export const normalizeCsvKey = (s) => String(s || "").toLowerCase().replace(/[^a-z0-9]/g, "");
export const normalizePartKey = (s) => String(s || "").trim().toLowerCase().replace(/\s+/g, "");
export const pickCsvField = (row, aliases) => {
  const aliasSet = new Set(aliases.map(normalizeCsvKey));
  const match = Object.entries(row).find(([k]) => aliasSet.has(normalizeCsvKey(k)));
  return match ? String(match[1] || "").trim() : "";
};
