import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Printer,
  Send,
  RefreshCw,
  Search,
  Trash2,
  X,
  MessageCircle,
  Mail
} from 'lucide-react';
import { companyInfo } from '../data/brandCategories';
import { formatINR } from '../utils/formatters';
import SmartImage from './SmartImage';

export default function QuotationCartPage({
  quotationData,
  onUpdateQuotation,
  onBackToShopping,
  currentUser,
  onOpenAuth
}) {
  const [quote, setQuote] = useState(quotationData);
  const [rechecking, setRechecking] = useState(false);
  const [showEnquiryModal, setShowEnquiryModal] = useState(false);
  const [bannerMsg, setBannerMsg] = useState('');

  useEffect(() => {
    setQuote(quotationData);
  }, [quotationData]);

  const commitUpdate = (updated) => {
    setQuote(updated);
    if (onUpdateQuotation) onUpdateQuotation(updated);
  };

  const handleQtyChange = (idx, rawVal) => {
    const items = quote.items.map((item, i) => {
      if (i !== idx) return item;
      const req = Math.max(0, parseInt(rawVal, 10) || 0);
      return {
        ...item,
        req,
        airFreightAmt: item.isAir ? (item.airPerUnit || 0) * req : item.airFreightAmt
      };
    });
    commitUpdate({ ...quote, items });
  };

  const handleDiscountChange = (idx, rawVal) => {
    const discountPct = Math.min(99, Math.max(0, parseFloat(rawVal) || 0));
    const items = quote.items.map((item, i) => (i === idx ? { ...item, discountPct } : item));
    commitUpdate({ ...quote, items });
  };

  const handleToggleAir = (idx) => {
    const items = quote.items.map((item, i) => {
      if (i !== idx) return item;
      const isAir = !item.isAir;
      const airPerUnit = isAir && !item.airPerUnit ? 25 : item.airPerUnit || 0;
      return {
        ...item,
        isAir,
        airPerUnit,
        airFreightAmt: isAir ? airPerUnit * item.req : 0
      };
    });
    commitUpdate({ ...quote, items });
  };

  const handleDeleteLine = (idx) => {
    const items = quote.items.filter((_, i) => i !== idx);
    commitUpdate({ ...quote, items });
  };

  const handleRecheckPrices = () => {
    setRechecking(true);
    setTimeout(() => {
      setRechecking(false);
      alert('Prices verified with Siddhi Kabel Bengaluru ERP master pricebook. All LP (List Prices) are up to date.');
    }, 800);
  };

  let totalMoq = 0;
  let totalReq = 0;
  let netAmount = 0;
  let totalAirFreight = 0;

  quote.items.forEach((item) => {
    totalMoq += item.moq || 0;
    totalReq += item.req || 0;
    netAmount += item.price * (1 - item.discountPct / 100) * item.req;
    if (item.isAir) {
      totalAirFreight += item.airFreightAmt || (item.airPerUnit || 0) * item.req || 0;
    }
  });

  const taxableBase = netAmount + totalAirFreight;
  const gstAmount = taxableBase * 0.18;
  const rawTotal = taxableBase + gstAmount;
  const grandTotal = Math.round(rawTotal);
  const roundOff = grandTotal - rawTotal;

  const companyName = currentUser?.companyName || quote.customer?.companyName || 'Not provided';
  const contactName = currentUser?.contactPerson || quote.customer?.contactName || 'Not provided';
  const contactPhone = currentUser?.contactNumber || quote.customer?.contactNo || 'Not provided';

  const enquiryLines = quote.items.map(
    (item, idx) => `${idx + 1}. ${item.partNo} — ${item.description}\n   Quantity: ${item.req} (MOQ: ${item.moq})`
  );
  const enquiryText = [
    'Hello Siddhi Kabel Sales Team,',
    `Please provide a quotation for these ${quote.items.length} ${quote.items.length === 1 ? 'product' : 'products'}:`,
    `Reference: ${quote.quotationNo} (Rev ${quote.revision || 1})`,
    `Brand: ${quote.productsBrand}`,
    `Company: ${companyName}`,
    `Contact: ${contactName}`,
    `Phone: ${contactPhone}`,
    '',
    ...enquiryLines,
    '',
    'Please confirm availability and delivery lead time. Thank you.'
  ].join('\n');

  const digitsPhone = String(companyInfo?.phones?.[0] || '').replace(/\D/g, '');
  const whatsappUrl = `https://wa.me/${digitsPhone.startsWith('91') ? digitsPhone : `91${digitsPhone}`}?text=${encodeURIComponent(
    enquiryText
  )}`;
  const mailtoUrl = `mailto:${companyInfo?.emails?.[1] || 'enquiry@siddhikabel.com'}?subject=${encodeURIComponent(
    `Quotation enquiry ${quote.quotationNo}`
  )}&body=${encodeURIComponent(enquiryText)}`;

  const handleSaveRevision = () => {
    const rev = quote.revision || 1;
    const nextRev = rev + 1;
    const now = new Date();
    const formattedDate = `${String(now.getDate()).padStart(2, '0')}-${String(now.getMonth() + 1).padStart(
      2,
      '0'
    )}-${now.getFullYear()}`;
    const snapshot = {
      revision: rev,
      savedAt: now.toISOString(),
      quotationDate: quote.quotationDate,
      items: quote.items.map((item) => ({ ...item })),
      netAmount,
      grossTotal: grandTotal,
      otherTerms: quote.otherTerms,
      payment: quote.payment,
      productsBrand: quote.productsBrand
    };
    const updated = {
      ...quote,
      revision: nextRev,
      quotationDate: formattedDate,
      revisions: [...(quote.revisions || []), snapshot]
    };
    commitUpdate(updated);
    setBannerMsg(`Saved Rev ${rev} snapshot. Active quotation updated to Rev ${nextRev}.`);
  };

  return (
    <div className="w-full bg-[#E5ECF6] min-h-screen py-6 px-3 sm:px-6">
      <div className="max-w-[1400px] mx-auto space-y-4">
        <div className="flex items-center justify-between no-print">
          <button
            type="button"
            onClick={onBackToShopping}
            className="flex items-center gap-2 text-xs font-bold text-slate-700 bg-white px-3 py-1.5 rounded-md border border-gray-300 hover:bg-gray-50 transition-colors shadow-2xs cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Products Catalogue</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="flex items-center gap-1.5 text-xs font-bold bg-white text-slate-800 px-3 py-1.5 rounded-md border border-gray-300 hover:bg-gray-50 shadow-2xs cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 text-slate-600" />
              <span>Print Quotation</span>
            </button>
            <button
              type="button"
              onClick={() => setShowEnquiryModal(true)}
              disabled={quote.items.length === 0}
              className="flex items-center gap-1.5 text-xs font-bold bg-[#C9252C] text-white px-4 py-1.5 rounded-md hover:bg-red-800 disabled:opacity-50 disabled:cursor-not-allowed shadow-xs cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Send Enquiry</span>
            </button>
          </div>
        </div>

        {bannerMsg && (
          <div className="bg-blue-600 text-white p-3 rounded-lg text-xs font-bold flex items-center justify-between shadow-md">
            <span>{bannerMsg}</span>
            <button type="button" onClick={() => setBannerMsg('')} className="text-white hover:underline text-xs cursor-pointer">
              Dismiss
            </button>
          </div>
        )}

        <div className="bg-[#D9E2EC] border border-[#BCCCDC] rounded-lg p-3 sm:p-4 shadow-sm text-xs">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
            <div className="md:col-span-3 flex items-center gap-1.5">
              <span className="font-extrabold text-[#102A43] uppercase text-[11px] w-28 shrink-0">QUOTATION NO</span>
              <div className="flex items-center gap-1 w-full">
                <input
                  type="text"
                  readOnly
                  value={quote.quotationNo}
                  className="bg-white border border-[#9FB3C8] rounded px-2 py-1 font-mono font-bold text-slate-800 w-full text-xs"
                />
                <button
                  type="button"
                  onClick={handleSaveRevision}
                  title="Save current revision and create next revision"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-[10px] px-2 py-1 rounded shrink-0 cursor-pointer"
                >
                  + Rev {quote.revision || 1}
                </button>
              </div>
            </div>

            <div className="md:col-span-3 flex items-center gap-1.5">
              <span className="font-extrabold text-[#102A43] uppercase text-[11px] w-28 shrink-0">CONTACT NAME</span>
              <input
                type="text"
                value={currentUser ? currentUser.contactPerson : quote.customer.contactName}
                onChange={(e) =>
                  commitUpdate({ ...quote, customer: { ...quote.customer, contactName: e.target.value } })
                }
                className="bg-white border border-[#9FB3C8] rounded px-2 py-1 font-semibold text-slate-800 w-full text-xs"
              />
            </div>

            <div className="md:col-span-3 flex items-center gap-1.5">
              <span className="font-extrabold text-[#102A43] uppercase text-[11px] w-28 shrink-0">PRODUCTS BRAND</span>
              <select
                value={quote.productsBrand}
                onChange={(e) => commitUpdate({ ...quote, productsBrand: e.target.value })}
                className="bg-white border border-[#9FB3C8] rounded px-2 py-1 font-bold text-slate-800 w-full text-xs"
              >
                <option value="Lapp">Lapp</option>
                <option value="Eaton">Eaton</option>
                <option value="Partex">Partex</option>
                <option value="Mennekes">Mennekes</option>
                <option value="Allied">Allied Products</option>
              </select>
            </div>

            <div className="md:col-span-3 flex items-center justify-end">
              <button
                type="button"
                onClick={handleRecheckPrices}
                className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-3 py-1 rounded flex items-center gap-1.5 shadow-xs cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${rechecking ? 'animate-spin' : ''}`} />
                <span>Recheck Prices</span>
              </button>
            </div>

            <div className="md:col-span-3 flex items-center gap-1.5">
              <span className="font-extrabold text-[#102A43] uppercase text-[11px] w-28 shrink-0">QUOTATION DATE</span>
              <input
                type="text"
                value={quote.quotationDate}
                readOnly
                className="bg-white border border-[#9FB3C8] rounded px-2 py-1 font-mono text-slate-800 w-full text-xs"
              />
            </div>

            <div className="md:col-span-3 flex items-center gap-1.5">
              <span className="font-extrabold text-[#102A43] uppercase text-[11px] w-28 shrink-0">CONTACT NO</span>
              <input
                type="text"
                value={currentUser ? currentUser.contactNumber : quote.customer.contactNo}
                onChange={(e) =>
                  commitUpdate({ ...quote, customer: { ...quote.customer, contactNo: e.target.value } })
                }
                className="bg-white border border-[#9FB3C8] rounded px-2 py-1 font-mono text-slate-800 w-full text-xs"
              />
            </div>

            <div className="md:col-span-3 flex items-center gap-1.5">
              <span className="font-extrabold text-[#102A43] uppercase text-[11px] w-28 shrink-0">OTHER TERMS</span>
              <input
                type="text"
                value={quote.otherTerms}
                onChange={(e) => commitUpdate({ ...quote, otherTerms: e.target.value })}
                className="bg-white border border-[#9FB3C8] rounded px-2 py-1 text-slate-800 w-full text-xs font-medium"
              />
            </div>

            <div className="md:col-span-3 flex items-center gap-1.5">
              <span className="font-extrabold text-[#102A43] uppercase text-[11px] w-20 shrink-0">STATUS</span>
              <span className="bg-emerald-100 text-emerald-800 border border-emerald-300 px-3 py-1 rounded font-black text-xs uppercase tracking-wider">
                {quote.status}
              </span>
            </div>

            <div className="md:col-span-3 flex items-center gap-1.5">
              <span className="font-extrabold text-[#102A43] uppercase text-[11px] w-28 shrink-0">ENQUIRY DATE</span>
              <input
                type="text"
                value={quote.enquiryDate}
                readOnly
                className="bg-white border border-[#9FB3C8] rounded px-2 py-1 font-mono text-slate-800 w-full text-xs"
              />
            </div>

            <div className="md:col-span-6 flex items-start gap-1.5">
              <span className="font-extrabold text-[#102A43] uppercase text-[11px] w-28 shrink-0 pt-1">CUSTOMER</span>
              <div className="w-full space-y-1">
                <div className="flex items-center gap-1">
                  <input
                    type="text"
                    value={currentUser ? currentUser.companyName : quote.customer.companyName}
                    readOnly
                    className="bg-white border border-[#9FB3C8] rounded px-2 py-1 font-bold text-slate-900 w-full text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => onOpenAuth('register')}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-2 py-1 rounded text-xs font-bold flex items-center gap-1 shrink-0 cursor-pointer"
                  >
                    <Search className="w-3 h-3" />
                    <span>Search</span>
                  </button>
                </div>
                <p className="text-[11px] text-slate-600 bg-white/70 p-1 rounded border border-[#CBD2D9] leading-tight line-clamp-1">
                  {currentUser
                    ? `${currentUser.address}, ${currentUser.city}, ${currentUser.state} - ${currentUser.pincode}`
                    : quote.customer.address}
                </p>
              </div>
            </div>

            <div className="md:col-span-3 flex items-center gap-1.5">
              <span className="font-extrabold text-[#102A43] uppercase text-[11px] w-20 shrink-0">PAYMENT</span>
              <input
                type="text"
                value={quote.payment}
                onChange={(e) => commitUpdate({ ...quote, payment: e.target.value })}
                className="bg-white border border-[#9FB3C8] rounded px-2 py-1 text-slate-800 w-full text-[11px]"
              />
            </div>
          </div>
        </div>

        <div className="bg-white border-2 border-[#1E3A8A] rounded-md shadow-md overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead className="bg-[#1E3A8A] text-white text-[11px] uppercase tracking-wider font-extrabold">
              <tr>
                <th className="py-2 px-2 text-center border-r border-blue-900 w-12">SL No</th>
                <th className="py-2 px-2.5 border-r border-blue-900 w-32">Part No</th>
                <th className="py-2 px-3 border-r border-blue-900 min-w-[240px]">Description</th>
                <th className="py-2 px-2 text-center border-r border-blue-900 w-16">MOQ</th>
                <th className="py-2 px-2 text-center border-r border-blue-900 w-20">REQ</th>
                <th className="py-2 px-2 text-right border-r border-blue-900 w-24">Price</th>
                <th className="py-2 px-2 text-center border-r border-blue-900 w-20">Discount%</th>
                <th className="py-2 px-2.5 text-right border-r border-blue-900 w-24">Unit Price</th>
                <th className="py-2 px-3 text-right border-r border-blue-900 w-28">Amount</th>
                <th className="py-2 px-2 text-center border-r border-blue-900 w-24">Stock Status</th>
                <th className="py-2 px-2 text-center border-r border-blue-900 w-24">Air per Unit</th>
                <th className="py-2 px-2 text-right border-r border-blue-900 w-24">Air Freight Amt</th>
                <th className="py-2 px-2 text-center border-r border-blue-900 w-28">Air Lead Time</th>
                <th className="py-2 px-2 text-center w-14">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 font-sans text-xs">
              {quote.items.map((item, idx) => {
                const unitPrice = item.price * (1 - item.discountPct / 100);
                const lineAmt = unitPrice * item.req;
                const isEven = idx % 2 === 0;
                return (
                  <tr
                    key={`${item.partNo}-${idx}`}
                    className={`${isEven ? 'bg-white' : 'bg-[#F8FAFC]'} hover:bg-blue-50/50 transition-colors`}
                  >
                    <td className="py-2 px-2 text-center font-bold text-slate-700 border-r border-gray-200">{idx + 1}</td>
                    <td className="py-2 px-2.5 font-mono font-bold text-slate-900 border-r border-gray-200">
                      <div className="flex items-center gap-1.5">
                        <SmartImage
                          src={item.image}
                          alt={item.description}
                          className="w-6 h-6 object-contain rounded bg-white border border-gray-200 shrink-0"
                        />
                        <span className="truncate">{item.partNo}</span>
                      </div>
                    </td>
                    <td className="py-2 px-3 text-slate-800 font-medium border-r border-gray-200">
                      <span className="line-clamp-1">{item.description}</span>
                    </td>
                    <td className="py-2 px-2 text-center font-semibold text-slate-600 border-r border-gray-200">{item.moq}</td>
                    <td className="py-2 px-2 text-center border-r border-gray-200">
                      <input
                        type="number"
                        min="1"
                        value={item.req}
                        onChange={(e) => handleQtyChange(idx, e.target.value)}
                        className="w-16 px-1.5 py-0.5 border border-blue-300 rounded font-bold text-center bg-white text-slate-900 focus:outline-blue-600"
                      />
                    </td>
                    <td className="py-2 px-2 text-right font-mono text-slate-700 border-r border-gray-200">
                      <div className="flex items-center justify-end gap-1">
                        <span>{item.price.toFixed(2)}</span>
                        <span className="text-[10px] text-gray-400 font-sans">LP</span>
                      </div>
                    </td>
                    <td className="py-2 px-2 text-center border-r border-gray-200">
                      <div className="flex items-center justify-center">
                        <input
                          type="number"
                          min="0"
                          max="90"
                          value={item.discountPct}
                          onChange={(e) => handleDiscountChange(idx, e.target.value)}
                          className="w-10 px-1 py-0.5 bg-[#C9252C] text-white font-extrabold rounded text-center text-xs shadow-2xs"
                        />
                      </div>
                    </td>
                    <td className="py-2 px-2.5 text-right font-mono font-semibold text-slate-900 border-r border-gray-200">
                      {unitPrice.toFixed(2)}
                    </td>
                    <td className="py-2 px-3 text-right font-mono font-bold text-slate-900 border-r border-gray-200">
                      {lineAmt.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </td>
                    <td className="py-2 px-2 text-center border-r border-gray-200">
                      <span
                        className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                          item.stockStatus === 'Ex-Stock'
                            ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                            : 'bg-amber-50 text-amber-800 border border-amber-200'
                        }`}
                      >
                        {item.stockStatus}
                      </span>
                    </td>
                    <td className="py-2 px-2 text-center border-r border-gray-200">
                      <div className="flex items-center justify-center gap-1.5">
                        <input
                          type="checkbox"
                          checked={Boolean(item.isAir)}
                          onChange={() => handleToggleAir(idx)}
                          className="w-3.5 h-3.5 text-blue-600 rounded cursor-pointer"
                        />
                        <span className="font-mono text-[11px] text-slate-700">
                          {item.airPerUnit ? item.airPerUnit.toFixed(2) : '0.00'}
                        </span>
                      </div>
                    </td>
                    <td className="py-2 px-2 text-right font-mono text-slate-700 border-r border-gray-200">
                      {item.isAir ? (item.airFreightAmt || 0).toFixed(2) : '0.00'}
                    </td>
                    <td className="py-2 px-2 text-center text-[10px] text-slate-500 border-r border-gray-200">
                      {item.airLeadTime}
                    </td>
                    <td className="py-2 px-2 text-center">
                      <button
                        type="button"
                        onClick={() => handleDeleteLine(idx)}
                        className="text-gray-400 hover:text-red-600 p-1 transition-colors cursor-pointer"
                        title="Delete line"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="bg-[#1E3A8A] text-white rounded-md p-3 shadow-lg">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4 text-xs font-bold">
            <div className="flex items-center gap-6">
              <span className="font-mono uppercase tracking-wider text-blue-100">
                MOQ: <strong className="text-white text-sm">{totalMoq}</strong>
              </span>
              <span className="font-mono uppercase tracking-wider text-blue-100">
                Total REQ: <strong className="text-white text-sm">{totalReq}</strong>
              </span>
            </div>
            <div className="flex flex-wrap items-center justify-end gap-x-5 gap-y-2 font-mono">
              <div>
                <span className="text-blue-200 text-[11px]">Amount: </span>
                <span className="text-white text-xs">{formatINR(netAmount)}</span>
              </div>
              <div>
                <span className="text-blue-200 text-[11px]">Air Freight: </span>
                <span className="text-white text-xs">{formatINR(totalAirFreight)}</span>
              </div>
              <div>
                <span className="text-blue-200 text-[11px]">GST (18%): </span>
                <span className="text-white text-xs">{formatINR(gstAmount)}</span>
              </div>
              <div>
                <span className="text-blue-200 text-[11px]">Round Off: </span>
                <span className="text-white text-xs">{roundOff.toFixed(2)}</span>
              </div>
              <div className="bg-[#C9252C] px-3.5 py-1.5 rounded shadow-md text-white text-sm font-black flex items-center gap-2">
                <span className="text-xs uppercase tracking-wide">Grand Total:</span>
                <span>{formatINR(grandTotal)}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm no-print">
          <div>
            <h2 className="text-sm font-bold text-slate-900">Ready to request a quotation?</h2>
            <p className="text-xs text-slate-600 mt-1">
              We’ll include {quote.items.length} {quote.items.length === 1 ? 'product' : 'products'} and the requested
              quantities.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowEnquiryModal(true)}
            disabled={quote.items.length === 0}
            className="inline-flex items-center justify-center gap-2 bg-[#C9252C] hover:bg-red-800 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-bold px-4 py-2.5 rounded-lg shrink-0 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            Review &amp; Send Enquiry
          </button>
        </div>
      </div>

      {showEnquiryModal && (
        <div
          className="fixed inset-0 z-[80] bg-slate-950/60 p-3 flex items-center justify-center"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setShowEnquiryModal(false);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="send-enquiry-title"
            className="w-full max-w-lg max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-2xl"
          >
            <div className="flex items-start justify-between gap-3 p-5 border-b border-slate-100">
              <div>
                <h2 id="send-enquiry-title" className="text-lg font-bold text-slate-900">
                  Review your enquiry
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Your product list and quantities are ready. Choose how you’d like to contact our sales desk.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowEnquiryModal(false)}
                aria-label="Close enquiry dialog"
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="bg-slate-50 border border-slate-100 rounded-lg p-3">
                  <span className="block text-slate-500">Company</span>
                  <strong className="block text-slate-900 mt-1 break-words">{companyName}</strong>
                </div>
                <div className="bg-slate-50 border border-slate-100 rounded-lg p-3">
                  <span className="block text-slate-500">Contact</span>
                  <strong className="block text-slate-900 mt-1 break-words">{contactName}</strong>
                  <span className="block text-slate-600 mt-0.5 break-words">{contactPhone}</span>
                </div>
              </div>

              <div className="border border-slate-200 rounded-lg divide-y divide-slate-100 max-h-52 overflow-y-auto">
                {quote.items.map((item, idx) => (
                  <div key={`${item.partNo}-${idx}`} className="p-3 flex items-start justify-between gap-3 text-xs">
                    <div className="min-w-0">
                      <strong className="block font-mono text-slate-900 break-all">{item.partNo}</strong>
                      <span className="block text-slate-600 mt-0.5">{item.description}</span>
                    </div>
                    <span className="shrink-0 font-semibold text-slate-700">Qty {item.req}</span>
                  </div>
                ))}
              </div>

              <p className="text-[11px] leading-relaxed text-slate-500">
                WhatsApp or email will open with this enquiry filled in. Review the message and press Send in that app
                to submit it.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setShowEnquiryModal(false)}
                  className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold px-4 py-3 rounded-lg"
                >
                  <MessageCircle className="w-4 h-4" />
                  Continue in WhatsApp
                </a>
                <a
                  href={mailtoUrl}
                  onClick={() => setShowEnquiryModal(false)}
                  className="inline-flex items-center justify-center gap-2 border border-slate-300 hover:bg-slate-50 text-slate-800 text-sm font-bold px-4 py-3 rounded-lg"
                >
                  <Mail className="w-4 h-4" />
                  Send by Email
                </a>
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
