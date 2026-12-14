import React, { useState } from 'react';
import { ShieldAlert, ArrowLeft, LogOut, Users, Database, Download, UserPlus, CheckCircle } from 'lucide-react';

export default function SuperAdminPortal({
  superAdminUser,
  admins,
  onAddAdmin,
  customers,
  products,
  quotations,
  onClose,
  onLogout
}) {
  const [activeTab, setActiveTab] = useState('staff');
  const [staffForm, setStaffForm] = useState({
    name: '',
    email: '',
    role: 'admin',
    phone: '',
    department: 'Sales & Inventory'
  });
  const [createdBanner, setCreatedBanner] = useState(false);

  const handleAddStaff = (e) => {
    e.preventDefault();
    if (!staffForm.name || !staffForm.email) {
      alert('Name and Email are required.');
      return;
    }
    const id = `ADM-00${admins.length + 1}`;
    onAddAdmin({ id, ...staffForm });
    setCreatedBanner(true);
    setStaffForm({ name: '', email: '', role: 'admin', phone: '', department: 'Sales & Inventory' });
    setTimeout(() => setCreatedBanner(false), 3000);
  };

  const handleDownloadBackup = () => {
    const payload = {
      timestamp: new Date().toISOString(),
      exportBy: superAdminUser.email,
      customers,
      products,
      quotations
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `siddhi-kabel-backup-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="w-full bg-[#FAF8F5] min-h-screen py-6 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="bg-linear-to-r from-amber-900 via-stone-900 to-slate-900 text-white rounded-xl p-5 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border border-amber-600/30">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-amber-500 text-slate-950 flex items-center justify-center font-black shadow-md">
              <ShieldAlert className="w-6 h-6 text-slate-950" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-black tracking-tight text-white">Siddhi Kabel Executive Super Admin Console</h1>
                <span className="bg-amber-400 text-slate-950 text-[10px] font-black px-2 py-0.5 rounded shadow-2xs">
                  SUPER ADMIN
                </span>
              </div>
              <p className="text-xs text-amber-200/80">
                Principal Administrator: <strong>{superAdminUser.email}</strong> • Full Master Rights
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-1.5 bg-white/10 hover:bg-white/20 text-xs font-bold rounded-lg border border-white/20 transition-colors flex items-center gap-1.5 text-white cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Storefront</span>
            </button>
            <button
              type="button"
              onClick={onLogout}
              className="px-3.5 py-1.5 bg-red-600 hover:bg-red-700 text-xs font-bold rounded-lg transition-colors flex items-center gap-1.5 text-white cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        <div className="flex border-b border-gray-200 space-x-2 text-xs font-bold">
          <button
            type="button"
            onClick={() => setActiveTab('staff')}
            className={`py-2 px-4 rounded-t-lg transition-colors flex items-center gap-2 cursor-pointer ${
              activeTab === 'staff'
                ? 'bg-white border-t-2 border-amber-600 text-amber-900 shadow-2xs font-extrabold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Users className="w-4 h-4 text-amber-600" />
            <span>Staff &amp; Admin Role Delegation ({admins.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('supabase')}
            className={`py-2 px-4 rounded-t-lg transition-colors flex items-center gap-2 cursor-pointer ${
              activeTab === 'supabase'
                ? 'bg-white border-t-2 border-amber-600 text-amber-900 shadow-2xs font-extrabold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Database className="w-4 h-4 text-emerald-600" />
            <span>Supabase Tables &amp; SQL Schema</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('export')}
            className={`py-2 px-4 rounded-t-lg transition-colors flex items-center gap-2 cursor-pointer ${
              activeTab === 'export'
                ? 'bg-white border-t-2 border-amber-600 text-amber-900 shadow-2xs font-extrabold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Download className="w-4 h-4 text-blue-600" />
            <span>Backup &amp; Data Export</span>
          </button>
        </div>

        {activeTab === 'staff' && (
          <div className="space-y-6">
            <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-xs space-y-4">
              <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
                <UserPlus className="w-4 h-4 text-amber-600" />
                <h3 className="text-sm font-bold text-slate-900">Provision New Admin or Super Admin User</h3>
              </div>
              {createdBanner && (
                <div className="p-3 bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs font-bold rounded-lg flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-600" />
                  <span>New Staff / Admin account provisioned successfully!</span>
                </div>
              )}
              <form onSubmit={handleAddStaff} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5 text-xs">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ramesh Kumar"
                    value={staffForm.name}
                    onChange={(e) => setStaffForm({ ...staffForm, name: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:border-amber-600 focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Official Email *</label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. ramesh@siddhikabel.com"
                    value={staffForm.email}
                    onChange={(e) => setStaffForm({ ...staffForm, email: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:border-amber-600 focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Security Role *</label>
                  <select
                    value={staffForm.role}
                    onChange={(e) => setStaffForm({ ...staffForm, role: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:border-amber-600 focus:outline-hidden font-bold"
                  >
                    <option value="admin">Operations Admin</option>
                    <option value="super_admin">Executive Super Admin</option>
                  </select>
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Department</label>
                  <input
                    type="text"
                    placeholder="e.g. Cables & Lapp Division"
                    value={staffForm.department}
                    onChange={(e) => setStaffForm({ ...staffForm, department: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:border-amber-600 focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Phone Number</label>
                  <input
                    type="tel"
                    placeholder="e.g. 9620000947"
                    value={staffForm.phone}
                    onChange={(e) => setStaffForm({ ...staffForm, phone: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:border-amber-600 focus:outline-hidden"
                  />
                </div>
                <div className="flex items-end">
                  <button
                    type="submit"
                    className="w-full py-2 bg-linear-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-bold rounded-md text-xs shadow-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <UserPlus className="w-3.5 h-3.5" />
                    <span>Create Staff Access</span>
                  </button>
                </div>
              </form>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-xs space-y-3">
              <h3 className="text-sm font-bold text-slate-900">Current Administrative Directory</h3>
              <div className="overflow-x-auto border border-gray-200 rounded-lg">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-700 font-bold border-b border-gray-200">
                    <tr>
                      <th className="p-3">Staff ID</th>
                      <th className="p-3">Name</th>
                      <th className="p-3">Email</th>
                      <th className="p-3">Role</th>
                      <th className="p-3">Department</th>
                      <th className="p-3">Contact</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 font-sans">
                    {admins.map((adm) => (
                      <tr key={adm.id} className="hover:bg-gray-50">
                        <td className="p-3 font-mono font-bold text-slate-700">{adm.id}</td>
                        <td className="p-3 font-bold text-slate-900">{adm.name}</td>
                        <td className="p-3 font-mono">{adm.email}</td>
                        <td className="p-3">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${
                              adm.role === 'super_admin'
                                ? 'bg-amber-100 text-amber-900 border border-amber-300'
                                : 'bg-blue-100 text-blue-900 border border-blue-200'
                            }`}
                          >
                            {adm.role === 'super_admin' ? 'Super Admin' : 'Admin'}
                          </span>
                        </td>
                        <td className="p-3 text-slate-600">{adm.department}</td>
                        <td className="p-3 font-mono text-slate-600">{adm.phone || 'N/A'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'supabase' && (
          <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-900">Supabase Production Database Architecture</h3>
                <p className="text-xs text-slate-500">
                  Normalized multi-brand relational schema (Lapp, Eaton, Partex, Mennekes, Allied Products)
                </p>
              </div>
              <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 text-xs font-bold rounded flex items-center gap-1.5">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                DDL Verified &amp; Seeded
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              {[
                {
                  name: 'Table: make',
                  desc: 'Company Name, Logo, Tag line, About Company (Lapp, Eaton, Partex, Mennekes, Allied Products)'
                },
                {
                  name: 'Table: make_group',
                  desc: 'Links to Make. Power and Control cables, Data & Communication, Cable Glands & Nuts, etc.'
                },
                {
                  name: 'Table: product_group',
                  desc: 'Sub-group of Make Group: Olflex Classic 110, Olflex Classic 110 SY, CY, Unitronic LiYY, etc.'
                },
                {
                  name: 'Table: products',
                  desc: 'SL No, Make, Group, Subgroup, Part No, Description, Core, Cross Section, Colour, List Price, Discount, OD, Weight, Tech Data'
                },
                {
                  name: 'Table: customers',
                  desc: 'Auto ID "SKPL-CUST 0001", Company Name, Address, City, State, Pincode, GST (unique), Contact Person, Phone, Password Hash'
                },
                {
                  name: 'Table: admin_users',
                  desc: 'Separate Admin & Super Admin Authentication tables with role check constraints.'
                }
              ].map((tbl) => (
                <div key={tbl.name} className="border border-gray-200 rounded-lg p-3 bg-gray-50 space-y-1.5">
                  <h4 className="font-bold text-slate-800 uppercase text-[11px] flex items-center gap-1.5">
                    <Database className="w-3.5 h-3.5 text-emerald-600" />
                    {tbl.name}
                  </h4>
                  <p className="text-[11px] text-slate-600">{tbl.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'export' && (
          <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-slate-900">Database Backup &amp; Export Center</h3>
            <p className="text-xs text-slate-500">
              Generate an immediate snapshot of all registered customer records, active quotations, and master product
              catalog.
            </p>
            <button
              type="button"
              onClick={handleDownloadBackup}
              className="py-2.5 px-4 bg-[#C9252C] hover:bg-red-800 text-white font-bold rounded-lg text-xs flex items-center gap-2 shadow-xs cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Download Master JSON Database Export</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
