import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, RotateCcw, X, AlertCircle, Eye, ShoppingCart, Loader2, Send } from 'lucide-react';
import { isAiConfigured, sendChatCompletion } from '../services/aiAssistant';

const QUICK_PROMPTS = [
  '3G 1.5 Sqmm ÖLFLEX cable',
  'SKINTOP cable glands',
  'Eaton MCCB switchgear',
  'Partex wire markers'
];

const WELCOME_MESSAGE = {
  id: 'welcome',
  role: 'assistant',
  content:
    'Welcome to Siddhi Kabel Product Assistant. Tell me what you need, or enter a part number. For a better match, share the application, voltage, core count, size, installation environment, and quantity. I’ll suggest products from our catalogue.',
  matchedProducts: []
};

export default function AIChatWidget({ products = [], onSelectProduct, onAddToCart }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([WELCOME_MESSAGE]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const endRef = useRef(null);
  const abortRef = useRef(null);
  const configured = isAiConfigured();

  useEffect(() => {
    if (isOpen) endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen, loading]);

  useEffect(() => () => abortRef.current?.abort(), []);

  const resetChat = () => {
    abortRef.current?.abort();
    setMessages([WELCOME_MESSAGE]);
    setErrorMsg('');
    setLoading(false);
  };

  const handleSend = async (presetText) => {
    const query = (presetText ?? input).trim();
    if (!query || loading) return;
    if (!configured) {
      setErrorMsg('Product recommendations are temporarily unavailable. Please browse our catalogue or contact our sales team.');
      return;
    }

    const userMsg = { id: `user-${Date.now()}`, role: 'user', content: query };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    if (!presetText) setInput('');
    setErrorMsg('');
    setLoading(true);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const apiHistory = nextHistory
        .filter((m) => m.id !== 'welcome')
        .slice(-10)
        .map(({ role, content }) => ({ role, content }));
      const res = await sendChatCompletion({ messages: apiHistory, products, signal: controller.signal });
      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          content: res.reply,
          matchedProducts: res.matchedProducts || []
        }
      ]);
    } catch (err) {
      if (err.name !== 'AbortError') setErrorMsg(err.message || 'Failed to get a response from OpenRouter.');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 font-sans flex flex-col items-end gap-2 no-print">
      {isOpen ? (
        <div className="w-[92vw] sm:w-[410px] h-[560px] max-h-[82vh] bg-white rounded-2xl shadow-2xl border border-brand-border flex flex-col overflow-hidden">
          <div className="bg-brand-slate text-white px-4 py-3 flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-brand-red flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4 text-amber-200" />
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-bold leading-tight truncate">Siddhi Kabel Product Assistant</h3>
                <p className="text-[11px] text-slate-300 truncate">Recommendations from our catalogue</p>
              </div>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={resetChat}
                title="Reset conversation"
                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title="Close assistant"
                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {!configured && (
            <div className="px-3 py-2 bg-amber-50 border-b border-amber-200 flex items-start gap-2 text-xs text-amber-900 shrink-0">
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <span>
                Product recommendations are temporarily unavailable. Please browse our catalogue or contact our sales team.
              </span>
            </div>
          )}

          <div className="flex-1 overflow-y-auto p-3 space-y-3 bg-[#FAF8F5]/60">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed whitespace-pre-wrap ${
                    msg.role === 'user'
                      ? 'bg-brand-red text-white rounded-br-sm'
                      : 'bg-white text-slate-800 border border-gray-200 rounded-bl-sm shadow-xs'
                  }`}
                >
                  {msg.content}
                </div>

                {msg.role === 'assistant' && Array.isArray(msg.matchedProducts) && msg.matchedProducts.length > 0 && (
                  <div className="mt-2 w-full max-w-[94%] space-y-1.5">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 px-1">
                      Catalogue matches
                    </p>
                    {msg.matchedProducts.slice(0, 6).map((item) => (
                      <div
                        key={item.id || item.partNo}
                        className="bg-white border border-gray-200 rounded-xl p-2.5 flex items-center justify-between gap-2 shadow-xs"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5">
                            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-700">
                              {item.make}
                            </span>
                            <span className="text-[11px] font-mono text-slate-500 truncate">#{item.partNo}</span>
                          </div>
                          <p className="text-xs font-semibold text-slate-900 truncate mt-0.5">{item.title}</p>
                          <p className="text-[11px] text-slate-500">
                            {item.priceOnRequest ? 'Price on Request' : `₹${item.listPrice}/${item.uom || 'M'}`} • MOQ{' '}
                            {item.moq || 1}
                          </p>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          {onSelectProduct && (
                            <button
                              type="button"
                              onClick={() => onSelectProduct(item)}
                              title="View product details"
                              className="p-1.5 rounded-lg border border-gray-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors cursor-pointer"
                            >
                              <Eye className="w-3.5 h-3.5" />
                            </button>
                          )}
                          {onAddToCart && (
                            <button
                              type="button"
                              onClick={() => onAddToCart(item)}
                              title="Add to quotation"
                              className="px-2 py-1.5 rounded-lg bg-brand-red hover:bg-brand-red-dark text-white text-[11px] font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                            >
                              <ShoppingCart className="w-3 h-3" />
                              <span>Quote</span>
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="flex items-start">
                <div className="bg-white border border-gray-200 rounded-2xl rounded-bl-sm px-3.5 py-2.5 text-xs text-slate-500 flex items-center gap-2 shadow-xs">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-brand-red" />
                  <span>Searching catalog &amp; thinking...</span>
                </div>
              </div>
            )}

            {errorMsg && (
              <div className="bg-red-50 border border-red-200 text-red-800 rounded-xl px-3 py-2 text-xs flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            <div ref={endRef} />
          </div>

          {messages.length === 1 && (
            <div className="px-3 py-2 bg-white border-t border-gray-100 flex flex-wrap gap-1.5 shrink-0">
              {QUICK_PROMPTS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => handleSend(q)}
                  className="text-[11px] px-2.5 py-1 rounded-full bg-[#FAF8F5] hover:bg-orange-50 text-slate-700 hover:text-brand-red border border-brand-border transition-colors cursor-pointer"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          <div className="p-3 bg-white border-t border-brand-border flex items-end gap-2 shrink-0">
            <textarea
              rows={1}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Describe your application or enter a part number..."
              className="flex-1 resize-none rounded-xl border border-gray-200 px-3 py-2 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red max-h-24"
            />
            <button
              type="button"
              onClick={() => handleSend()}
              disabled={loading || !input.trim()}
              className="p-2.5 rounded-xl bg-brand-red hover:bg-brand-red-dark disabled:opacity-40 disabled:cursor-not-allowed text-white transition-colors shrink-0 cursor-pointer"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Open AI Product Assistant"
          title="AI Cable Assistant"
          className="group flex items-center justify-center w-12 h-12 bg-white hover:bg-slate-50 text-slate-800 rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.14)] hover:shadow-[0_6px_24px_rgba(66,133,244,0.28)] transition-all duration-200 border border-gray-200/90 ring-1 ring-black/5 hover:scale-105 cursor-pointer"
        >
          <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0 group-hover:rotate-12 transition-transform" aria-hidden="true">
            <defs>
              <linearGradient id="geminiSparkGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#4285F4" />
                <stop offset="50%" stopColor="#9B72CB" />
                <stop offset="100%" stopColor="#D96570" />
              </linearGradient>
            </defs>
            <path
              fill="url(#geminiSparkGrad)"
              d="M12 2C12.4 7.1 16.9 11.6 22 12C16.9 12.4 12.4 16.9 12 22C11.6 16.9 7.1 12.4 2 12C7.1 11.6 11.6 7.1 12 2Z"
            />
          </svg>
        </button>
      )}
    </div>
  );
}
