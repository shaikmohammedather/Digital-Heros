import React from "react";
import useUrlShortener from "./hooks/useUrlShortener";
import UrlForm from "./components/UrlForm";
import ResultCard from "./components/ResultCard";
import Toast from "./components/Toast";

const App = () => {
  const {
    inputUrl,
    result,
    loading,
    error,
    fieldError,
    toast,
    handleInputChange,
    handleSubmit,
    handleReset,
  } = useUrlShortener();

  return (
    <div className="bg-mesh min-h-screen relative overflow-hidden flex flex-col">
      {/* ── Decorative orbs ── */}
      <div className="orb orb-1" aria-hidden="true" />
      <div className="orb orb-2" aria-hidden="true" />
      <div className="orb orb-3" aria-hidden="true" />

      {/* ── Header ── */}
      <header className="relative z-10 py-6 px-6">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            {/* Logo icon */}
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-glow">
              <svg
                className="w-5 h-5 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                />
              </svg>
            </div>
            <span className="text-lg font-bold tracking-tight">
              <span className="gradient-text">Link</span>
              <span className="text-white">Snap</span>
            </span>
          </div>

          <span className="text-xs text-slate-600 font-medium hidden sm:block">
            Free · Fast · Simple
          </span>
        </div>
      </header>

      {/* ── Main content ── */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 py-12">
        <div className="w-full max-w-xl mx-auto">
          {/* Hero text */}
          <div className="text-center mb-10 animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-brand-600/10 border border-brand-500/20 rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 rounded-full bg-accent-400 animate-pulse-slow" />
              <span className="text-xs font-medium text-brand-300 tracking-wide">
                URL Shortener
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight mb-4 tracking-tight">
              <span className="text-white">Shorten any</span>
              <br />
              <span className="gradient-text">link instantly</span>
            </h1>

            <p className="text-slate-400 text-base sm:text-lg max-w-md mx-auto leading-relaxed">
              Paste your long URL below and get a clean, shareable short link in
              seconds.
            </p>
          </div>

          {/* Main card */}
          <div className="glass-card p-6 sm:p-8">
            <UrlForm
              inputUrl={inputUrl}
              fieldError={fieldError}
              loading={loading}
              onChange={handleInputChange}
              onSubmit={handleSubmit}
              onReset={handleReset}
              hasResult={!!result}
            />

            {/* API error (not field-level) */}
            {error && !fieldError && (
              <div
                role="alert"
                className="mt-4 flex items-start gap-3 p-4 rounded-xl bg-red-950/50 border border-red-500/25 animate-fade-in"
              >
                <svg
                  className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
                  />
                </svg>
                <p className="text-sm text-red-300">{error}</p>
              </div>
            )}

            {/* Result card */}
            {result && <ResultCard result={result} />}
          </div>

          {/* Features strip */}
          {!result && (
            <div className="mt-8 grid grid-cols-3 gap-4 text-center animate-fade-in">
              {[
                { icon: "⚡", label: "Instant", desc: "Links in milliseconds" },
                { icon: "📊", label: "Analytics", desc: "Track every click" },
                { icon: "🔒", label: "Reliable", desc: "Always available" },
              ].map(({ icon, label, desc }) => (
                <div key={label} className="flex flex-col items-center gap-1">
                  <span className="text-xl">{icon}</span>
                  <span className="text-xs font-semibold text-slate-300">
                    {label}
                  </span>
                  <span className="text-xs text-slate-600 hidden sm:block">
                    {desc}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
      <div class="footer-info">
        <h3>Shaik Mohammed Ather</h3>

        <a href="mailto:shaikmohammedather5@gmail.com">
          shaikmohammedather5@gmail.com
        </a>
      </div>

      <a
        href="https://digitalheroesco.com"
        target="_blank"
        rel="noopener noreferrer"
        class="digital-heroes-btn"
      >
        Built for Digital Heroes
      </a>

      {/* ── Footer ── */}
      <footer className="relative z-10 py-5 px-6 text-center">
        <p className="text-xs text-slate-700">
          Built with React, Express & MongoDB Atlas
        </p>
      </footer>

      {/* ── Toast notifications ── */}
      <Toast toast={toast} />
    </div>
  );
};

export default App;
