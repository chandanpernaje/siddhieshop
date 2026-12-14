import React from 'react';

export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto py-10 px-4 sm:px-6 space-y-6">
      <div className="bg-white rounded-xl border border-gray-200 p-6 sm:p-8 space-y-4 shadow-xs">
        <h1 className="text-2xl font-black text-slate-900">About Siddhi Kabel Corporation Pvt Ltd</h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          Headquartered in Banashankari 3rd Stage, Bengaluru, Siddhi Kabel Corporation Pvt Ltd has been an authorized
          stockist and technology partner for premier international electrical and industrial automation manufacturers
          for over 33 years.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
          <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
            <h3 className="font-bold text-orange-900 text-sm">LAPP Official Distributor</h3>
            <p className="text-xs text-orange-800 mt-1">
              Direct from Stuttgart &amp; Bengaluru manufacturing plants. Over 40,000 SKUs in ÖLFLEX, UNITRONIC, SKINTOP,
              and SILVYN.
            </p>
          </div>
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
            <h3 className="font-bold text-blue-900 text-sm">EATON Switchgear Partner</h3>
            <p className="text-xs text-blue-800 mt-1">
              Authorized dealer for NZM MCCB, ACB, VCB, DILM Contactors, and Bussmann High Speed Semiconductor Fuses.
            </p>
          </div>
          <div className="p-4 bg-red-50 rounded-lg border border-red-200">
            <h3 className="font-bold text-red-900 text-sm">PARTEX Marking Systems</h3>
            <p className="text-xs text-red-800 mt-1">
              Swedish precision wire identification machines, wire markers, cable ties, and heat shrink solutions.
            </p>
          </div>
          <div className="p-4 bg-rose-50 rounded-lg border border-rose-200">
            <h3 className="font-bold text-rose-900 text-sm">MENNEKES Industrial Plugs</h3>
            <p className="text-xs text-rose-800 mt-1">
              German engineered CEE plugs, receptacles, switched and interlocked sockets, and AMAXX modular units.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
