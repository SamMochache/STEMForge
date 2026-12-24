import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle2Icon, AlertCircleIcon } from 'lucide-react';

const messages: Record<string, { title: string; description: string }> = {
  confirmed: { title: 'Your subscription is confirmed', description: 'You are on the STEMForge updates list. Thank you for your interest.' },
  invalid: { title: 'This link is no longer valid', description: 'The email link may have expired or already been used. You can subscribe again from our website.' },
  inactive: { title: 'This subscription is inactive', description: 'This email address is not currently subscribed to STEMForge updates.' },
  unsubscribed: { title: 'You have been unsubscribed', description: 'You will no longer receive STEMForge newsletter emails.' },
};

export function NewsletterStatusPage() {
  const [params] = useSearchParams();
  const status = params.get('status') || 'invalid';
  const message = messages[status] || messages.invalid;
  const success = status === 'confirmed' || status === 'unsubscribed';

  return (
    <section className="min-h-[60vh] flex items-center justify-center px-5 py-20 bg-white dark:bg-neutral-950 transition-colors">
      <div className="w-full max-w-xl text-center">
        {success ? <CheckCircle2Icon className="mx-auto mb-5 text-blue-600 dark:text-blue-400" size={42} aria-hidden="true" /> : <AlertCircleIcon className="mx-auto mb-5 text-neutral-400 dark:text-neutral-500" size={42} aria-hidden="true" />}
        <h1 className="text-3xl font-light text-neutral-900 dark:text-white mb-3">{message.title}</h1>
        <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed mb-8">{message.description}</p>
        <Link to="/" className="inline-flex bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-400 text-white px-6 py-3 transition-colors">Return to STEMForge</Link>
      </div>
    </section>
  );
}
