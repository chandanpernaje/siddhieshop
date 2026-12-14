import React, { useState } from 'react';
import { Award, ShieldCheck, ArrowRight, MapPin, Phone, Mail, MessageCircle, CheckCircle2, Send } from 'lucide-react';
import { companyInfo as defaultCompanyInfo } from '../data/brandCategories';
import SmartImage from './SmartImage';

export default function Footer({ onSelectBrand, companyInfo = defaultCompanyInfo }) {
  const [enquiry, setEnquiry] = useState({ contact: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!enquiry.contact.trim() || !enquiry.message.trim()) return;
    setSent(true);
    setEnquiry({ contact: '', message: '' });
  };

  const dealerships = [
    {
      id: 'lapp',
      name: 'LAPP',
      desc: 'Cables & Accessories',
      logo: (
        <div className="bg-white px-2 py-0.5 rounded flex items-center">
          <SmartImage src="/assets/logos/lapp_clean.png" alt="LAPP" className="h-4 w-auto object-contain" />
        </div>
      )
    },
    {
      id: 'eaton',
      name: 'EATON',
      desc: 'Switchgears, Fuses & UPS',
      logo: (
        <div className="bg-white px-2 py-0.5 rounded flex items-center">
          <SmartImage src="/assets/logos/eaton_clean.png" alt="EATON" className="h-4 w-auto object-contain" />
        </div>
      )
    },
    {
      id: 'partex',
      name: 'PARTEX',
      desc: 'Marking Systems & Ties',
      logo: (
        <div className="bg-white px-2 py-0.5 rounded flex items-center">
          <SmartImage src="/assets/logos/partex_clean.png" alt="PARTEX" className="h-4 w-auto object-contain" />
        </div>
      )
    },
    {
      id: 'mennekes',
      name: 'MENNEKES',
      desc: 'Plugs, Sockets & AMAXX',
      logo: (
        <div className="bg-white px-2 py-0.5 rounded flex items-center">
          <SmartImage src="/assets/logos/mennekes_clean.png" alt="MENNEKES" className="h-4 w-auto object-contain" />
        </div>
      )
    },
    {
      id: 'allied',
      name: 'ALLIED',
      desc: 'Earthing, Tools & Armoured',
      logo: (
        <svg viewBox="0 0 90 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-4.5 w-auto">
          <polygon points="9,2 17,6.5 17,15.5 9,20 1,15.5 1,6.5" fill="#7E22CE" />
          <path d="M5.5 15l3.5-8 3.5 8m-5.5-2.5h4" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <text x="21" y="16.5" fill="#9333EA" fontFamily="Roboto, system-ui, sans-serif" fontWeight="900" fontSize="12.5" letterSpacing="0.8">
            ALLIED
          </text>
        </svg>
      )
    }
  ];

  const primaryPhone = companyInfo?.phones?.[0] || '9886058511';
  const secondaryPhone = companyInfo?.phones?.[1] || '9620000947';
  const primaryEmail = companyInfo?.emails?.[0] || 'sales@siddhikabel.com';
  const secondaryEmail = companyInfo?.emails?.[1] || 'enquiry@siddhikabel.com';
  const addressStr =
    typeof companyInfo?.address === 'object'
      ? companyInfo.address?.full
      : companyInfo?.address || defaultCompanyInfo.address;

  return (
    <footer className="w-full bg-gradient-to-b from-[#131924] via-[#101621] to-[#0B0F17] text-slate-300 text-xs no-print">
      <div className="h-1 w-full bg-gradient-to-r from-[#C9252C] via-[#FF5900] to-[#C9252C]" />
      <div className="w-full px-3 sm:px-6 md:px-8 py-8 sm:py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 xl:gap-6 items-stretch">
          <div className="lg:col-span-3 flex flex-col justify-between bg-white/[0.025] border border-white/[0.07] rounded-2xl p-4 sm:p-5 space-y-4">
            <div className="space-y-3.5">
              <div className="flex items-center">
                <div className="bg-white px-3 py-2 rounded-xl shadow-md inline-block border border-slate-200/80">
                  <SmartImage
                    src="/assets/doc_images/image1.png"
                    fallbackSrc="/assets/siddhi_logo.png"
                    alt="Siddhi Kabel Corporation Private Limited"
                    className="h-9 sm:h-10 w-auto object-contain"
                  />
                </div>
              </div>
              <p className="text-xs text-slate-300/90 leading-relaxed">
                Siddhi Kabel Corporation Private Limited supplies world-leading electrical cables, switchgears, plugs,
                and safety equipment. Trusted partner for major industrial manufacturing, automation, panel builders, and
                infrastructure projects across India.
              </p>
            </div>
            <div className="flex items-center gap-2 pt-1 flex-wrap">
              <span className="px-2.5 py-1 bg-amber-500/10 rounded-lg text-[11px] text-amber-300 font-bold border border-amber-400/25 flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                33+ Years Engineering Trust
              </span>
              <span className="px-2.5 py-1 bg-emerald-500/10 rounded-lg text-[11px] text-emerald-300 font-bold border border-emerald-400/25 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                100% Genuine OEM
              </span>
            </div>
          </div>

          <div className="lg:col-span-3 bg-white/[0.025] border border-white/[0.07] rounded-2xl p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
              <h4 className="text-xs font-black text-white uppercase tracking-wider">Authorised Dealerships</h4>
              <span className="text-[10px] text-emerald-400 font-semibold tracking-normal flex items-center gap-1 shrink-0">
                <ShieldCheck className="w-3 h-3 text-emerald-400" />
                Direct OEM Stockist
              </span>
            </div>
            <div className="space-y-1.5">
              {dealerships.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectBrand && onSelectBrand(item.id)}
                  className="w-full text-left group cursor-pointer transition-all duration-150 flex items-center justify-between py-2 px-2.5 rounded-xl bg-white/[0.025] hover:bg-white/[0.08] border border-white/[0.06] hover:border-white/20"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="h-5 flex items-center shrink-0">{item.logo}</div>
                    <span className="text-[11px] text-slate-300/90 group-hover:text-white transition-colors truncate">
                      — {item.desc}
                    </span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-amber-400 group-hover:translate-x-0.5 transition-all shrink-0 ml-1.5" />
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3 bg-white/[0.025] border border-white/[0.07] rounded-2xl p-4 sm:p-5 flex flex-col justify-between space-y-3">
            <div className="space-y-3">
              <h4 className="text-xs font-black text-white uppercase tracking-wider border-b border-white/10 pb-2.5">
                Registered Office &amp; Hub
              </h4>
              <div className="space-y-2.5 text-xs text-slate-300/90">
                <div className="flex items-start gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-white/[0.05] border border-white/10 flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-[#C9252C]" />
                  </div>
                  <p className="leading-snug">{addressStr}</p>
                </div>
                <div className="flex items-center gap-2 text-[11px] font-mono text-emerald-200 bg-emerald-500/10 px-3 py-1.5 rounded-lg border border-emerald-500/25">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>GSTIN: {companyInfo?.gstin || '29AAKCS4821B1Z4'}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-white/[0.05] border border-white/10 flex items-center justify-center shrink-0">
                    <Phone className="w-3.5 h-3.5 text-emerald-400" />
                  </div>
                  <div className="space-x-2">
                    <a href={`tel:${primaryPhone}`} className="hover:text-white font-mono font-semibold transition-colors">
                      +91 {primaryPhone}
                    </a>
                    <span className="text-slate-600">/</span>
                    <a href={`tel:${secondaryPhone}`} className="hover:text-white font-mono font-semibold transition-colors">
                      {secondaryPhone}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-white/[0.05] border border-white/10 flex items-center justify-center shrink-0 mt-0.5">
                    <Mail className="w-3.5 h-3.5 text-sky-400" />
                  </div>
                  <div className="flex flex-col text-[11px] space-y-0.5">
                    <a href={`mailto:${primaryEmail}`} className="hover:text-white transition-colors">
                      {primaryEmail}
                    </a>
                    <a href={`mailto:${secondaryEmail}`} className="hover:text-white transition-colors">
                      {secondaryEmail}
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <a
              href={`https://wa.me/91${primaryPhone}?text=${encodeURIComponent(
                'Hello Siddhi Kabel, I would like a quotation for industrial electrical products.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-3.5 py-2 rounded-xl text-xs transition-all shadow-lg shadow-emerald-950/30"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Sales Desk</span>
            </a>
          </div>

          <div className="lg:col-span-3 bg-white/[0.035] border border-white/[0.09] rounded-2xl p-4 sm:p-5 flex flex-col justify-between space-y-3 shadow-lg">
            <div className="space-y-3">
              <h4 className="text-xs font-black text-white uppercase tracking-wider border-b border-white/10 pb-2.5">
                Quick Enquiry
              </h4>
              {sent ? (
                <div className="bg-emerald-950/60 border border-emerald-700/60 rounded-xl p-3.5 text-[11px] text-emerald-200 space-y-2">
                  <div className="flex items-center gap-1.5 font-bold text-emerald-300">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Enquiry Received</span>
                  </div>
                  <p className="leading-relaxed">Our Bengaluru sales desk will respond shortly.</p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="text-emerald-300 hover:text-emerald-200 underline font-semibold cursor-pointer"
                  >
                    Send another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-2.5">
                  <input
                    type="text"
                    required
                    placeholder="Phone or Email"
                    value={enquiry.contact}
                    onChange={(e) => setEnquiry((prev) => ({ ...prev, contact: e.target.value }))}
                    className="w-full rounded-xl bg-[#0A0E16] border border-slate-700/80 px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-[#C9252C] focus:ring-2 focus:ring-[#C9252C]/25 transition-all"
                  />
                  <textarea
                    rows={3}
                    required
                    placeholder="Part No / Requirement..."
                    value={enquiry.message}
                    onChange={(e) => setEnquiry((prev) => ({ ...prev, message: e.target.value }))}
                    className="w-full rounded-xl bg-[#0A0E16] border border-slate-700/80 px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-[#C9252C] focus:ring-2 focus:ring-[#C9252C]/25 transition-all resize-none"
                  />
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-[#C9252C] to-[#A31B21] hover:from-[#DC2626] hover:to-[#C9252C] text-white font-bold py-2.5 px-3.5 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all shadow-md shadow-red-950/30 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send Enquiry</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#090D14] py-3.5 px-3 sm:px-6 md:px-8 border-t border-white/[0.08] text-[11px] text-slate-400">
        <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <p>
            © {new Date().getFullYear()} Siddhi Kabel Corporation Pvt Ltd. All rights reserved. Authorised Stockist for
            LAPP, EATON, PARTEX &amp; MENNEKES.
          </p>
          <div className="flex items-center gap-3 text-slate-400 text-[11px] flex-wrap justify-center">
            <a href="#privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <span className="text-slate-600">•</span>
            <a href="#terms" className="hover:text-white transition-colors">
              Terms of Service
            </a>
            <span className="text-slate-600">•</span>
            <a
              href="#compliance"
              className="hover:text-white transition-colors px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/10 font-semibold text-slate-300"
            >
              ISO 9001:2015 Certified
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
