import React, { useState, useEffect } from 'react';
import {
  X,
  ShieldCheck,
  ShieldAlert,
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Mail,
  Key,
  Lock
} from 'lucide-react';

export default function AuthModal({
  isOpen,
  onClose,
  initialView = 'register',
  customers,
  onRegisterCustomer,
  onLoginCustomer,
  onLoginAdmin,
  onSetPassword
}) {
  if (!isOpen) return null;

  const [view, setView] = useState(initialView);
  const [regForm, setRegForm] = useState({
    email: '',
    companyName: '',
    address: '',
    city: 'Bengaluru',
    state: 'Karnataka',
    pincode: '560085',
    gstNumber: '',
    contactPerson: '',
    contactNumber: ''
  });
  const [regErr, setRegErr] = useState('');
  const [newCustomer, setNewCustomer] = useState(null);
  const [setPwdLink, setSetPwdLink] = useState('');
  const [pwdForm, setPwdForm] = useState({ password: '', confirmPassword: '' });
  const [pwdDone, setPwdDone] = useState(false);

  const [forgotForm, setForgotForm] = useState({ companyName: '', gstNumber: '' });
  const [forgotResult, setForgotResult] = useState(null);
  const [forgotErr, setForgotErr] = useState('');

  const [loginForm, setLoginForm] = useState({ identifier: '', password: '' });
  const [loginErr, setLoginErr] = useState('');

  const [adminForm, setAdminForm] = useState({ email: 'sales@siddhikabel.com', password: '123456' });
  const [adminErr, setAdminErr] = useState('');

  const [superForm, setSuperForm] = useState({ email: 'superadmin@siddhikabel.com', password: 'superadmin' });
  const [superErr, setSuperErr] = useState('');

  useEffect(() => {
    if (initialView) {
      setView(initialView === 'customer' ? 'login' : initialView);
      setAdminErr('');
      setSuperErr('');
      setLoginErr('');
    }
  }, [initialView, isOpen]);

  const handleRegister = (e) => {
    e.preventDefault();
    setRegErr('');
    if (!regForm.email || !regForm.companyName || !regForm.address || !regForm.contactPerson || !regForm.contactNumber) {
      setRegErr('Please fill all mandatory fields marked with *');
      return;
    }
    if (regForm.gstNumber && regForm.gstNumber.trim()) {
      const gstUpper = regForm.gstNumber.trim().toUpperCase();
      const dup = customers.find((c) => c.gstNo && c.gstNo.toUpperCase() === gstUpper);
      if (dup) {
        setRegErr(`GST Number ${gstUpper} is already registered under ${dup.companyName}. Duplicate GST numbers are not allowed.`);
        return;
      }
    }
    if (customers.find((c) => c.email.toLowerCase() === regForm.email.trim().toLowerCase())) {
      setRegErr(`An account with email ${regForm.email} already exists. Please log in.`);
      return;
    }

    const nextNum = customers.length + 1;
    const customerId = `SKPL-CUST ${String(nextNum).padStart(4, '0')}`;
    const created = {
      id: customerId,
      code: customerId,
      email: regForm.email.trim(),
      companyName: regForm.companyName.trim(),
      address: regForm.address.trim(),
      city: regForm.city.trim(),
      state: regForm.state.trim(),
      pincode: regForm.pincode.trim(),
      gstNo: regForm.gstNumber.trim().toUpperCase(),
      contactPerson: regForm.contactPerson.trim(),
      contactNumber: regForm.contactNumber.trim(),
      hasPassword: false,
      createdAt: new Date().toISOString()
    };

    onRegisterCustomer(created);
    setNewCustomer(created);
    setSetPwdLink(
      `https://siddhikabel.com/auth/set-password?token=${customerId.replace(/\s+/g, '-')}&email=${encodeURIComponent(
        created.email
      )}`
    );
    setView('password_set_step');
  };

  const handleSetPassword = (e) => {
    e.preventDefault();
    if (!pwdForm.password || pwdForm.password.length < 6) {
      alert('Password must be at least 6 characters long.');
      return;
    }
    if (pwdForm.password !== pwdForm.confirmPassword) {
      alert('Passwords do not match.');
      return;
    }
    if (newCustomer) onSetPassword(newCustomer.id, pwdForm.password);
    setPwdDone(true);
    setTimeout(() => {
      onClose();
    }, 1800);
  };

  const handleForgotSubmit = (e) => {
    e.preventDefault();
    setForgotErr('');
    setForgotResult(null);
    const match = customers.find(
      (c) =>
        c.companyName.toLowerCase().trim() === forgotForm.companyName.toLowerCase().trim() &&
        c.gstNo &&
        c.gstNo.toUpperCase().trim() === forgotForm.gstNumber.toUpperCase().trim()
    );
    if (!match) {
      setForgotErr(
        'No matching registered company found with that exact Company Name and GST Number. Please verify your details or contact Siddhi Kabel desk.'
      );
      return;
    }
    setForgotResult({
      customer: match,
      resetLink: `https://siddhikabel.com/auth/reset-password?token=RESET-${match.id.replace(/\s+/g, '-')}`
    });
  };

  const handleCustomerLogin = (e) => {
    e.preventDefault();
    setLoginErr('');
    const idLower = loginForm.identifier.trim().toLowerCase();
    const match = customers.find(
      (c) => c.email.toLowerCase() === idLower || c.id.toLowerCase() === idLower || c.companyName.toLowerCase() === idLower
    );
    if (!match) {
      setLoginErr('No customer found with that Email or Customer ID. Please register first.');
      return;
    }
    onLoginCustomer(match);
    onClose();
  };

  const handleAdminLogin = (e) => {
    e.preventDefault();
    setAdminErr('');
    const emailLower = adminForm.email.trim().toLowerCase();
    const pwd = adminForm.password;
    if (emailLower === 'sales@siddhikabel.com' && pwd === '123456') {
      onLoginAdmin({
        id: 'ADM-003',
        name: 'Siddhi Sales Admin',
        email: 'sales@siddhikabel.com',
        role: 'admin',
        department: 'Sales & Inventory Management'
      });
      onClose();
    } else if (emailLower === 'admin@siddhikabel.com' && (pwd === '123456' || pwd === 'admin')) {
      onLoginAdmin({
        id: 'ADM-002',
        name: 'Operations Admin',
        email: 'admin@siddhikabel.com',
        role: 'admin',
        department: 'Sales & Warehouse Logistics'
      });
      onClose();
    } else {
      setAdminErr('Invalid Admin credentials. Use email: sales@siddhikabel.com and password: 123456');
    }
  };

  const handleSuperLogin = (e) => {
    e.preventDefault();
    setSuperErr('');
    if (superForm.email.trim() === 'superadmin@siddhikabel.com') {
      onLoginAdmin({
        id: 'ADM-001',
        name: 'Super Administrator',
        email: 'superadmin@siddhikabel.com',
        role: 'super_admin',
        department: 'Executive Management'
      });
      onClose();
    } else {
      setSuperErr('Invalid Super Admin credentials. Use superadmin@siddhikabel.com');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 overflow-y-auto animate-fadeIn">
      <div className="bg-white border border-gray-200 rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden my-6">
        <div className="bg-[#FAF3EB] border-b border-[#E8DAC8] p-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-md bg-[#C9252C] text-white flex items-center justify-center font-black text-sm shadow-xs">
              SK
            </div>
            <div>
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-tight">Siddhi Kabel B2B Portal</h3>
              <p className="text-[11px] text-slate-500 font-medium">Customer Database &amp; Authorised Access</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-200 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex border-b border-gray-200 bg-gray-50 overflow-x-auto text-xs font-bold">
          <button
            type="button"
            onClick={() => {
              setView('register');
              setRegErr('');
            }}
            className={`py-2.5 px-4 whitespace-nowrap transition-colors cursor-pointer ${
              view === 'register'
                ? 'border-b-2 border-[#C9252C] bg-white text-[#C9252C]'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Customer Registration
          </button>
          <button
            type="button"
            onClick={() => {
              setView('login');
              setLoginErr('');
            }}
            className={`py-2.5 px-4 whitespace-nowrap transition-colors cursor-pointer ${
              view === 'login'
                ? 'border-b-2 border-[#C9252C] bg-white text-[#C9252C]'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Customer Login
          </button>
          <button
            type="button"
            onClick={() => {
              setView('forgot_password');
              setForgotErr('');
            }}
            className={`py-2.5 px-4 whitespace-nowrap transition-colors cursor-pointer ${
              view === 'forgot_password'
                ? 'border-b-2 border-[#C9252C] bg-white text-[#C9252C]'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Forgot Password
          </button>
          <button
            type="button"
            onClick={() => {
              setView('admin_login');
              setAdminErr('');
            }}
            className={`py-2.5 px-4 whitespace-nowrap transition-colors flex items-center gap-1.5 cursor-pointer ${
              view === 'admin_login'
                ? 'border-b-2 border-slate-900 bg-white text-slate-900'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
            <span>Admin Login</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setView('super_admin_login');
              setSuperErr('');
            }}
            className={`py-2.5 px-4 whitespace-nowrap transition-colors flex items-center gap-1.5 cursor-pointer ${
              view === 'super_admin_login'
                ? 'border-b-2 border-amber-600 bg-white text-amber-900 font-extrabold'
                : 'text-amber-800 hover:text-amber-950'
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5 text-amber-600" />
            <span>Super Admin</span>
          </button>
        </div>

        <div className="p-6">
          {view === 'register' && (
            <form onSubmit={handleRegister} className="space-y-4">
              <div className="bg-amber-50/70 border border-amber-200 rounded-lg p-3 text-xs text-amber-900">
                Register your company to generate quotation numbers, request price re-checks, and place verified RFQs.
              </div>
              {regErr && (
                <div className="bg-red-50 border border-red-200 text-red-700 text-xs p-3 rounded-lg flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{regErr}</span>
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Company Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Aaviza Electronics Pvt Ltd"
                    value={regForm.companyName}
                    onChange={(e) => setRegForm({ ...regForm, companyName: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:border-[#C9252C] focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. procurement@company.com"
                    value={regForm.email}
                    onChange={(e) => setRegForm({ ...regForm, email: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:border-[#C9252C] focus:outline-hidden"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="font-bold text-slate-700 block mb-1">Company Address *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. No 24, Erangattu Thottam, Industrial Estate"
                    value={regForm.address}
                    onChange={(e) => setRegForm({ ...regForm, address: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:border-[#C9252C] focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">City *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Bengaluru"
                    value={regForm.city}
                    onChange={(e) => setRegForm({ ...regForm, city: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:border-[#C9252C] focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">State *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Karnataka"
                    value={regForm.state}
                    onChange={(e) => setRegForm({ ...regForm, state: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:border-[#C9252C] focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Pin Code *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 560085"
                    value={regForm.pincode}
                    onChange={(e) => setRegForm({ ...regForm, pincode: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:border-[#C9252C] focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">
                    GST Number <span className="text-gray-400 font-normal">(Not Mandatory - No duplicates allowed)</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 29AAAAA0000A1Z5"
                    value={regForm.gstNumber}
                    onChange={(e) => setRegForm({ ...regForm, gstNumber: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:border-[#C9252C] focus:outline-hidden uppercase font-mono"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Contact Person *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Mariappan M."
                    value={regForm.contactPerson}
                    onChange={(e) => setRegForm({ ...regForm, contactPerson: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:border-[#C9252C] focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Contact Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 9886058511"
                    value={regForm.contactNumber}
                    onChange={(e) => setRegForm({ ...regForm, contactNumber: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:border-[#C9252C] focus:outline-hidden"
                  />
                </div>
              </div>
              <div className="pt-3">
                <button
                  type="submit"
                  className="w-full py-2.5 bg-[#C9252C] hover:bg-[#A31B21] text-white font-bold rounded-lg text-xs shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Complete B2B Registration &amp; Generate Customer ID</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}

          {view === 'password_set_step' && newCustomer && (
            <div className="space-y-4">
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-emerald-900 space-y-2">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <h4 className="text-sm font-bold">Registration Successful! Customer Record Created.</h4>
                </div>
                <p className="text-xs">
                  Your official Siddhi Kabel Customer ID has been assigned:
                  <strong className="text-emerald-800 text-sm ml-1.5 font-mono bg-white px-2 py-0.5 rounded border border-emerald-300">
                    {newCustomer.id}
                  </strong>
                </p>
              </div>
              <div className="border border-blue-200 bg-blue-50/60 rounded-xl p-4 space-y-2 text-xs text-blue-900">
                <div className="flex items-center gap-2 font-bold">
                  <Mail className="w-4 h-4 text-blue-600" />
                  <span>Simulated Official Email Sent to: {newCustomer.email}</span>
                </div>
                <p className="text-[11px] text-blue-800">
                  Subject: Welcome to Siddhi Kabel Corporation Pvt Ltd - Your Account &amp; Password Set Link
                </p>
                <div className="p-2.5 bg-white rounded-md border border-blue-200 font-mono text-[11px] text-slate-800 break-all">
                  Password Set Link:{' '}
                  <a href="#set-password" onClick={(e) => e.preventDefault()} className="text-[#C9252C] underline font-bold">
                    {setPwdLink}
                  </a>
                </div>
              </div>
              <form onSubmit={handleSetPassword} className="space-y-3 pt-2">
                <h4 className="text-xs font-bold text-slate-900">Set Your Secure Account Password:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">New Password (min 6 chars)</label>
                    <input
                      type="password"
                      required
                      placeholder="••••••••"
                      value={pwdForm.password}
                      onChange={(e) => setPwdForm({ ...pwdForm, password: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:border-[#C9252C] focus:outline-hidden"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">Confirm Password</label>
                    <input
                      type="password"
                      required
                      placeholder="••••••••"
                      value={pwdForm.confirmPassword}
                      onChange={(e) => setPwdForm({ ...pwdForm, confirmPassword: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:border-[#C9252C] focus:outline-hidden"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs shadow-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Key className="w-3.5 h-3.5" />
                  <span>Set Password &amp; Activate Customer Account</span>
                </button>
              </form>
              {pwdDone && (
                <div className="p-3 bg-emerald-100 border border-emerald-300 text-emerald-900 text-xs font-bold rounded-lg text-center animate-bounce">
                  Password Set Successfully! Logging you in...
                </div>
              )}
            </div>
          )}

          {view === 'forgot_password' && (
            <div className="space-y-4">
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-xs text-slate-600">
                To reset your password, search by your registered <strong>Company Name</strong> and enter your{' '}
                <strong>GST Number</strong>. A secure reset link will be generated.
              </div>
              {forgotErr && (
                <div className="bg-red-50 border border-red-200 text-red-700 text-xs p-3 rounded-lg flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{forgotErr}</span>
                </div>
              )}
              <form onSubmit={handleForgotSubmit} className="space-y-3 text-xs">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Registered Company Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Aaviza Electronics Pvt. Ltd"
                    value={forgotForm.companyName}
                    onChange={(e) => setForgotForm({ ...forgotForm, companyName: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:border-[#C9252C] focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">GST Number *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 33AABCA1234D1Z8"
                    value={forgotForm.gstNumber}
                    onChange={(e) => setForgotForm({ ...forgotForm, gstNumber: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:border-[#C9252C] focus:outline-hidden uppercase font-mono"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 bg-[#C9252C] hover:bg-[#A31B21] text-white font-bold rounded-lg text-xs shadow-xs transition-colors cursor-pointer"
                >
                  Verify Company &amp; Send Password Reset Link
                </button>
              </form>
              {forgotResult && (
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-xs space-y-2 text-emerald-900 animate-fadeIn">
                  <div className="flex items-center gap-2 font-bold">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>
                      Company Verified: {forgotResult.customer.companyName} ({forgotResult.customer.id})
                    </span>
                  </div>
                  <p className="text-[11px] text-emerald-800">
                    A password reset link has been dispatched to {forgotResult.customer.email}.
                  </p>
                  <div className="p-2 bg-white rounded border border-emerald-200 font-mono text-[10px] break-all">
                    Reset URL: <span className="text-[#C9252C] font-bold">{forgotResult.resetLink}</span>
                  </div>
                </div>
              )}
            </div>
          )}

          {view === 'login' && (
            <form onSubmit={handleCustomerLogin} className="space-y-4">
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs text-slate-600">
                Sign in with your registered <strong>Email Address</strong> or{' '}
                <strong>Customer ID (e.g. SKPL-CUST 0001)</strong>.
              </div>
              {loginErr && (
                <div className="bg-red-50 border border-red-200 text-red-700 text-xs p-3 rounded-lg flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{loginErr}</span>
                </div>
              )}
              <div className="space-y-3 text-xs">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Email or Customer ID</label>
                  <input
                    type="text"
                    required
                    placeholder="mariappan@aaviza.com or SKPL-CUST 0001"
                    value={loginForm.identifier}
                    onChange={(e) => setLoginForm({ ...loginForm, identifier: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:border-[#C9252C] focus:outline-hidden"
                  />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="font-bold text-slate-700">Password</label>
                    <button
                      type="button"
                      onClick={() => setView('forgot_password')}
                      className="text-[11px] text-[#C9252C] hover:underline cursor-pointer"
                    >
                      Forgot Password?
                    </button>
                  </div>
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={loginForm.password}
                    onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:border-[#C9252C] focus:outline-hidden"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full py-2.5 bg-[#C9252C] hover:bg-[#A31B21] text-white font-bold rounded-lg text-xs shadow-md transition-colors cursor-pointer"
              >
                Log In to Customer Account
              </button>
              <div className="text-center pt-2">
                <span className="text-xs text-gray-500">Don&apos;t have an account yet? </span>
                <button
                  type="button"
                  onClick={() => setView('register')}
                  className="text-xs font-bold text-[#C9252C] hover:underline cursor-pointer"
                >
                  Register Now
                </button>
              </div>
            </form>
          )}

          {view === 'admin_login' && (
            <form onSubmit={handleAdminLogin} className="space-y-4">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-xs text-blue-900 flex items-start gap-2.5">
                <ShieldCheck className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold">Authorised Operations Admin Access</h4>
                  <p className="text-[11px] text-blue-700 mt-0.5">
                    For sales engineers and warehouse stock managers to review quotations, adjust list prices, update
                    discounts, and check inventory.
                  </p>
                </div>
              </div>
              {adminErr && <div className="bg-red-50 border border-red-200 text-red-700 text-xs p-3 rounded-lg">{adminErr}</div>}
              <div className="space-y-3 text-xs">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Admin Official Email</label>
                  <input
                    type="email"
                    required
                    value={adminForm.email}
                    onChange={(e) => setAdminForm({ ...adminForm, email: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:border-blue-600 focus:outline-hidden font-mono"
                  />
                  <p className="text-[10px] text-gray-400 mt-1">Default pre-set: sales@siddhikabel.com</p>
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Admin Password</label>
                  <input
                    type="password"
                    required
                    value={adminForm.password}
                    onChange={(e) => setAdminForm({ ...adminForm, password: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:border-blue-600 focus:outline-hidden"
                  />
                  <p className="text-[10px] text-gray-400 mt-1">Default demo password: 123456</p>
                </div>
              </div>
              <button
                type="submit"
                className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-lg text-xs shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Sign In to Admin Portal</span>
              </button>
            </form>
          )}

          {view === 'super_admin_login' && (
            <form onSubmit={handleSuperLogin} className="space-y-4">
              <div className="bg-linear-to-r from-amber-50 to-orange-50 border border-amber-300 rounded-lg p-3 text-xs text-amber-950 flex items-start gap-2.5">
                <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-black text-amber-900">Executive Super Administrator Access</h4>
                  <p className="text-[11px] text-amber-800 mt-0.5">
                    Highest security role: Full master database authority, staff/admin creation, GST verification,
                    Supabase SQL schema sync, and financial approvals.
                  </p>
                </div>
              </div>
              {superErr && <div className="bg-red-50 border border-red-200 text-red-700 text-xs p-3 rounded-lg">{superErr}</div>}
              <div className="space-y-3 text-xs">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Super Admin Email</label>
                  <input
                    type="email"
                    required
                    value={superForm.email}
                    onChange={(e) => setSuperForm({ ...superForm, email: e.target.value })}
                    className="w-full px-3 py-2 border border-amber-300 rounded-md focus:border-amber-600 focus:outline-hidden font-mono"
                  />
                  <p className="text-[10px] text-gray-400 mt-1">Default pre-set: superadmin@siddhikabel.com</p>
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Super Admin Security Key / Password</label>
                  <input
                    type="password"
                    required
                    value={superForm.password}
                    onChange={(e) => setSuperForm({ ...superForm, password: e.target.value })}
                    className="w-full px-3 py-2 border border-amber-300 rounded-md focus:border-amber-600 focus:outline-hidden"
                  />
                  <p className="text-[10px] text-gray-400 mt-1">Default demo password: superadmin</p>
                </div>
              </div>
              <button
                type="submit"
                className="w-full py-2.5 bg-linear-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-extrabold rounded-lg text-xs shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Lock className="w-4 h-4 text-amber-200" />
                <span>Authenticate as Super Administrator</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
