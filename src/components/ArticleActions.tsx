'use client';

import { useState } from 'react';
import { Share2, Printer, Check } from 'lucide-react';

export function ArticleActions({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        // fallback to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <div className="no-print" style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
      <button type="button" className="btn light sm" onClick={handleShare}>
        {copied ? (
          <>
            <Check size={14} aria-hidden="true" /> Link Copied
          </>
        ) : (
          <>
            <Share2 size={14} aria-hidden="true" /> Share Article
          </>
        )}
      </button>
      <button type="button" className="btn light sm" onClick={() => window.print()}>
        <Printer size={14} aria-hidden="true" /> Print Article
      </button>
    </div>
  );
}
