import React, { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { CheckCircle2Icon } from 'lucide-react';

const UNSUBSCRIBE_API_URL = 'https://api.stemforge.co.ke/api/newsletter/unsubscribe/';

export function NewsletterUnsubscribePage() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token') || '';
  const [submitting, setSubmitting] = useState(false);
  const [complete, setComplete] = useState(false);
  const [error, setError] = useState('');

  const handleUnsubscribe = async () => {
    setSubmitting(true);
    setError('');
    try {
      const response = await fetch(UNSUBSCRIBE_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token }),
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(payload.message || 'This unsubscribe link is invalid or has expired.');
      setComplete(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'We could not process your request. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="min-h-[60vh] flex items-center justify-center px-5 py-20 bg-white dark:bg-neutral-950 transition-colors">
      <div className="w-full max-w-xl text-center">
        {complete ? (
          <>
            <CheckCircle2Icon className="mx-auto mb-5 text-blue-600 dark:text-blue-400" size={42} aria-hidden="true" />
            <h1 className="text-3xl font-light text-neutral-900 dark:text-white mb-3">You have been unsubscribed</h1>
            <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed mb-8">You will no longer receive STEMForge newsletter emails. You can subscribe again at any time.</p>
            <Link to="/" className="inline-flex bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-400 text-white px-6 py-3 transition-colors">Return to STEMForge</Link>
          </>
        ) : (
          <>
            <h1 className="text-3xl font-light text-neutral-900 dark:text-white mb-3">Unsubscribe from STEMForge updates?</h1>
            <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed mb-8">Confirm below if you no longer want to receive our newsletter by email.</p>
            <button type="button" onClick={handleUnsubscribe} disabled={!token || submitting} className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-400 disabled:opacity-50 text-white px-6 py-3 transition-colors">
              {submitting ? 'Processing…' : 'Confirm unsubscribe'}
            </button>
            {error && <p role="alert" className="mt-5 text-sm text-red-600 dark:text-red-400">{error}</p>}
            {!token && <p role="alert" className="mt-5 text-sm text-red-600 dark:text-red-400">This unsubscribe link is missing its token.</p>}
            <p className="mt-6"><Link to="/" className="text-sm text-neutral-500 dark:text-neutral-400 hover:text-blue-600 dark:hover:text-blue-400">Keep me subscribed and return to STEMForge</Link></p>
          </>
        )}
      </div>
    </section>
  );
}
