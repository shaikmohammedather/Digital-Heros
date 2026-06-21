import React, { useState } from 'react';

const truncate = (str, n = 60) =>
  str && str.length > n ? str.slice(0, n) + '…' : str;

const ResultCard = ({ result }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(result.shortUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers
      const el = document.createElement('textarea');
      el.value = result.shortUrl;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const formattedDate = new Date(result.createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <div className="glass-card p-6 mt-6 animate-slide-up" role="region" aria-label="URL shortening result">
      {/* Success header */}
      <div className="flex items-center gap-2 mb-5">
        <div className="w-7 h-7 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center flex-shrink-0">
          <svg className="w-3.5 h-3.5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <span className="text-emerald-400 text-sm font-semibold tracking-wide uppercase">Link Ready</span>
      </div>

      {/* Short URL row */}
      <div className="mb-5">
        <p className="text-xs text-slate-500 uppercase tracking-widest mb-2 font-medium">Your Short URL</p>
        <div className="flex items-center gap-3 p-3.5 rounded-xl bg-brand-600/10 border border-brand-500/20">
          <a
            id="short-url-link"
            href={result.shortUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 min-w-0 text-brand-300 font-semibold text-base hover:text-brand-200 transition-colors truncate"
          >
            {result.shortUrl}
          </a>
          <button
            id="copy-btn"
            onClick={handleCopy}
            title={copied ? 'Copied!' : 'Copy to clipboard'}
            aria-label={copied ? 'Copied!' : 'Copy short URL'}
            className={`btn-copy flex-shrink-0 px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              copied ? 'copied' : ''
            }`}
          >
            {copied ? (
              <>
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                Copied!
              </>
            ) : (
              <>
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round"
                    d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                Copy
              </>
            )}
          </button>
        </div>
      </div>

      {/* Original URL */}
      <div className="mb-5">
        <p className="text-xs text-slate-500 uppercase tracking-widest mb-2 font-medium">Original URL</p>
        <a
          id="original-url-link"
          href={result.originalUrl}
          target="_blank"
          rel="noopener noreferrer"
          title={result.originalUrl}
          className="block text-slate-400 text-sm hover:text-slate-300 transition-colors break-all leading-relaxed"
        >
          {truncate(result.originalUrl, 80)}
        </a>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/[0.05]">
        {/* Clicks */}
        <div className="stat-badge text-center" role="group" aria-label="Click count">
          <p className="text-2xl font-bold gradient-text">{result.clicks}</p>
          <p className="text-xs text-slate-500 mt-0.5 font-medium">
            {result.clicks === 1 ? 'Click' : 'Clicks'}
          </p>
        </div>

        {/* Created at */}
        <div className="stat-badge text-center" role="group" aria-label="Creation date">
          <p className="text-sm font-semibold text-slate-300">{formattedDate}</p>
          <p className="text-xs text-slate-500 mt-0.5 font-medium">Created</p>
        </div>
      </div>

      {/* Short code badge */}
      <div className="mt-3 text-center">
        <span className="inline-flex items-center gap-1.5 text-xs text-slate-600 font-mono">
          <span>Code:</span>
          <span className="bg-white/5 px-2 py-0.5 rounded-md text-slate-400">{result.shortCode}</span>
        </span>
      </div>
    </div>
  );
};

export default ResultCard;
