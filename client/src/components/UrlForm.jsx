import React from 'react';
import Loader from './Loader';

const UrlForm = ({ inputUrl, fieldError, loading, onChange, onSubmit, onReset, hasResult }) => {
  return (
    <form
      id="url-shorten-form"
      onSubmit={onSubmit}
      noValidate
      className="animate-fade-in"
    >
      {/* Input row */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1 min-w-0">
          <label htmlFor="url-input" className="sr-only">
            Enter a long URL to shorten
          </label>
          <input
            id="url-input"
            type="url"
            value={inputUrl}
            onChange={(e) => onChange(e.target.value)}
            placeholder="https://example.com/very/long/url/that/needs-shortening"
            autoComplete="off"
            spellCheck="false"
            disabled={loading}
            aria-invalid={!!fieldError}
            aria-describedby={fieldError ? 'url-error' : undefined}
            className={`url-input px-4 py-3.5 rounded-xl text-sm font-medium ${
              fieldError ? 'error' : ''
            }`}
          />
        </div>

        <button
          type="submit"
          id="shorten-btn"
          disabled={loading}
          className="btn-primary px-6 py-3.5 rounded-xl text-sm whitespace-nowrap flex items-center justify-center gap-2 min-w-[140px]"
        >
          {loading ? (
            <>
              <Loader size={18} />
              <span>Shortening…</span>
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round"
                  d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
              </svg>
              <span>Shorten URL</span>
            </>
          )}
        </button>
      </div>

      {/* Field error */}
      {fieldError && (
        <p
          id="url-error"
          role="alert"
          className="mt-2.5 text-sm text-red-400 flex items-center gap-1.5 animate-fade-in"
        >
          <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
          </svg>
          {fieldError}
        </p>
      )}

      {/* Shorten another link */}
      {hasResult && !loading && (
        <div className="mt-3 text-center">
          <button
            type="button"
            id="shorten-another-btn"
            onClick={onReset}
            className="text-sm text-brand-400 hover:text-brand-300 transition-colors underline underline-offset-2"
          >
            ← Shorten another URL
          </button>
        </div>
      )}
    </form>
  );
};

export default UrlForm;
