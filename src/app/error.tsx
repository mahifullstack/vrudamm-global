'use client';

import Link from 'next/link';

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="section" style={{ paddingTop: 150, textAlign: 'center' }}>
      <div className="container" style={{ maxWidth: 600 }}>
        <span className="eyebrow" style={{ justifyContent: 'center' }}>Error</span>
        <h1>Something went wrong</h1>
        <p style={{ margin: '14px 0 28px' }}>{error.message || 'An unexpected error occurred.'}</p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
          <button type="button" className="btn btn-primary" onClick={() => reset()}>
            Try Again
          </button>
          <Link href="/" className="btn btn-outline">
            Return to Home
          </Link>
        </div>
      </div>
    </section>
  );
}

