import { useState, useCallback } from 'react';
import { shortenUrl } from '../services/api';

const isValidUrl = (str) => {
  try {
    const url = new URL(str);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
};

const useUrlShortener = () => {
  const [inputUrl, setInputUrl]     = useState('');
  const [result, setResult]         = useState(null);
  const [loading, setLoading]       = useState(false);
  const [error, setError]           = useState('');
  const [fieldError, setFieldError] = useState('');
  const [toast, setToast]           = useState(null); // { type: 'success'|'error', message }

  const showToast = useCallback((type, message) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 3500);
  }, []);

  const handleInputChange = useCallback((value) => {
    setInputUrl(value);
    if (fieldError) setFieldError('');
    if (error) setError('');
  }, [fieldError, error]);

  const handleSubmit = useCallback(async (e) => {
    e?.preventDefault();

    // Client-side validation
    const trimmed = inputUrl.trim();
    if (!trimmed) {
      setFieldError('Please enter a URL.');
      return;
    }
    if (!isValidUrl(trimmed)) {
      setFieldError('Please enter a valid URL (must start with http:// or https://).');
      return;
    }

    setFieldError('');
    setError('');
    setLoading(true);

    try {
      const data = await shortenUrl(trimmed);
      setResult(data.data);
      showToast('success', 'Short URL created successfully!');
    } catch (err) {
      const msg =
        err?.response?.data?.message ||
        err?.message ||
        'Something went wrong. Please try again.';
      setError(msg);
      showToast('error', msg);
    } finally {
      setLoading(false);
    }
  }, [inputUrl, showToast]);

  const handleReset = useCallback(() => {
    setInputUrl('');
    setResult(null);
    setError('');
    setFieldError('');
  }, []);

  return {
    inputUrl,
    result,
    loading,
    error,
    fieldError,
    toast,
    handleInputChange,
    handleSubmit,
    handleReset,
  };
};

export default useUrlShortener;
