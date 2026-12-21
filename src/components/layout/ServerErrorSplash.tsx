'use client';

import { useState } from 'react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { RotateCw } from 'lucide-react';
import styles from './ServerErrorSplash.module.css';

type Diagnostics = {
  reference: string;
  timestamp: string;
};

function buildReference(): string {
  const bytes = new Uint8Array(4);

  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    crypto.getRandomValues(bytes);
  } else {
    for (let index = 0; index < bytes.length; index += 1) {
      bytes[index] = Math.floor(Math.random() * 256);
    }
  }

  return `ERR-${Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase()}`;
}

/**
 * Full-screen error gate. Rendered from the root layout on every page load with
 * no dismiss control by design — the site beneath it stays inert while it is
 * shown. The retry action simply reloads the page, which lands back here.
 */
export default function ServerErrorSplash() {
  const pathname = usePathname();
  // Generated during render so the error report is already filled in on the
  // server; the reference and timestamp are allowed to differ when the client
  // hydrates (they are per-load values, not shared state).
  const [diagnostics] = useState<Diagnostics>(() => ({
    reference: buildReference(),
    timestamp: new Date().toUTCString(),
  }));

  return (
    <section
      className={styles.splash}
      data-server-error-splash
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="server-error-title"
      aria-describedby="server-error-copy"
    >
      <div className={styles.texture} aria-hidden="true" />

      <div className={styles.frame} aria-hidden="true">
        <span className={`${styles.corner} ${styles.cornerTopLeft}`} />
        <span className={`${styles.corner} ${styles.cornerTopRight}`} />
        <span className={`${styles.corner} ${styles.cornerBottomLeft}`} />
        <span className={`${styles.corner} ${styles.cornerBottomRight}`} />
      </div>

      <header className={styles.topbar}>
        <span className={styles.brand}>
          <span className={styles.brandMark}>
            <Image
              src="/logo.jpg"
              alt=""
              width={64}
              height={64}
              priority
              className={styles.brandLogo}
            />
          </span>
          <span className={styles.brandText}>
            <span className={styles.brandName}>Zhua Furniture</span>
            <span className={styles.brandSub}>zhuafurniture.com</span>
          </span>
        </span>

        <span className={styles.statusChip}>
          <span className={styles.statusDot} aria-hidden="true" />
          Service error
        </span>
      </header>

      <div className={styles.content}>
        <span className={styles.codeBadge}>HTTP 500 · Internal Server Error</span>

        <div className={styles.code} aria-hidden="true">
          500
        </div>

        <h1 id="server-error-title" className={styles.title}>
          Something went <em>wrong</em> on our end.
        </h1>

        <p id="server-error-copy" className={styles.copy}>
          An unexpected error interrupted this request. Our team has been notified
          and is working to restore the site — please try again in a few minutes.
        </p>

        <dl className={styles.diagnostics} aria-label="Error diagnostics">
          <div className={styles.diagRow}>
            <dt>Error reference</dt>
            <dd suppressHydrationWarning>{diagnostics.reference}</dd>
          </div>
          <div className={styles.diagRow}>
            <dt>Request</dt>
            <dd>GET {pathname || '/'}</dd>
          </div>
          <div className={styles.diagRow}>
            <dt>Timestamp</dt>
            <dd suppressHydrationWarning>{diagnostics.timestamp}</dd>
          </div>
          <div className={styles.diagRow}>
            <dt>Status</dt>
            <dd className={styles.diagError}>500 Internal Server Error</dd>
          </div>
        </dl>

        <a href={pathname || '/'} className={styles.retry}>
          <RotateCw size={15} strokeWidth={2.4} aria-hidden="true" />
          Try again
        </a>

        <p className={styles.hint}>
          If the problem persists, contact us with the error reference above.
        </p>
      </div>

      <footer className={styles.footer}>
        Zhua Furniture — Service temporarily unavailable
      </footer>
    </section>
  );
}
