import React from 'react';
import { FileText } from 'lucide-react';
import { technicalComparisonTables } from '../data/lappTechnicalData';

function cellClass(cell) {
  if (cell.highlight === 'green') return 'font-bold text-emerald-700';
  if (cell.highlight === 'orange') return 'font-bold text-[#ea580c]';
  if (cell.highlight === 'blue') return 'font-bold text-[#0284c7]';
  if (cell.highlight === 'bold' || cell.bold) return 'font-bold text-slate-900';
  return '';
}

export default function TechnicalComparisonTable({ categoryId, categoryTitle, productSections = [] }) {
  const staticTable = technicalComparisonTables[categoryId];

  if (staticTable) {
    return (
      <div className="bg-white border border-slate-200 rounded-lg p-4 shadow-2xs mt-5">
        <h3 className="text-sm font-extrabold text-slate-900 mb-3 flex items-center gap-2">
          <FileText className="w-4 h-4 text-[#ff6600]" />
          <span>{staticTable.title}</span>
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-[11.5px]">
            <thead>
              <tr className="bg-slate-50 border-b-2 border-slate-200 text-left text-slate-600 font-bold">
                {staticTable.columns.map((col, idx) => (
                  <th key={idx} className="py-2 px-2.5">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {staticTable.rows.map((row, rIdx) => (
                <tr key={rIdx} className="hover:bg-slate-50">
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className={`py-2 px-2.5 ${cellClass(cell)}`}>
                      {cell.text}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (!productSections || productSections.length === 0) return null;

  return (
    <div className="bg-white border border-slate-200 rounded-lg p-4 shadow-2xs mt-5">
      <h3 className="text-sm font-extrabold text-slate-900 mb-3 flex items-center gap-2">
        <FileText className="w-4 h-4 text-[#ff6600]" />
        <span>Technical Comparison • {categoryTitle || 'Product Sub-Groups'}</span>
      </h3>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-[11.5px]">
          <thead>
            <tr className="bg-slate-50 border-b-2 border-slate-200 text-left text-slate-600 font-bold">
              <th className="py-2 px-2.5">Product Group</th>
              <th className="py-2 px-2.5">Technical Summary</th>
              <th className="py-2 px-2.5">Rating / Size / Core</th>
              <th className="py-2 px-2.5">Finish / Colour</th>
              <th className="py-2 px-2.5">Key Specifications</th>
              <th className="py-2 px-2.5">Available SKUs</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-700">
            {productSections.map((sec, idx) => {
              const first = sec.items[0] || {};
              const specSummary = first.specs
                ? Object.entries(first.specs)
                    .slice(0, 2)
                    .map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(', ') : v}`)
                    .join(' • ')
                : 'OEM Certified';
              return (
                <tr key={idx} className="hover:bg-slate-50">
                  <td className="py-2 px-2.5 font-bold text-slate-900">{sec.title}</td>
                  <td className="py-2 px-2.5">{sec.subtitle || first.subtitle || '-'}</td>
                  <td className="py-2 px-2.5 font-bold text-slate-900">{first.core || first.crossSection || '-'}</td>
                  <td className="py-2 px-2.5">{first.colour || '-'}</td>
                  <td className="py-2 px-2.5 font-bold text-emerald-700">{specSummary}</td>
                  <td className="py-2 px-2.5 font-semibold text-[#0284c7]">
                    {sec.items.length} {sec.items.length === 1 ? 'Item' : 'Items'} ({first.partNo})
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
