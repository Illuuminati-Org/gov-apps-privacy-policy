import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import type { AppPrivacySpec } from '../data/appsPrivacyData';

interface PolicyQuickDialogProps {
  app: AppPrivacySpec | null;
  onClose: () => void;
}

export function PolicyQuickDialog({ app, onClose }: PolicyQuickDialogProps) {
  useEffect(() => {
    if (!app) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [app, onClose]);

  if (!app) return null;

  const authLabel =
    app.authIdentifier === 'username'
      ? 'Local username + password (PBKDF2-HMAC-SHA256)'
      : app.authIdentifier === 'displayName_email'
        ? 'Local display name, email + password (PBKDF2-HMAC-SHA256)'
        : 'Local email + password (PBKDF2-HMAC-SHA256)';

  return (
    <div
      className="dialog-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dialog-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="dialog-panel">
        <div className="dialog-header">
          <div>
            <h2 id="dialog-title">{app.name}</h2>
            <div className="app-pkg">{app.packageId}</div>
          </div>
          <button
            type="button"
            className="dialog-close"
            onClick={onClose}
            aria-label="Close dialog"
          >
            ×
          </button>
        </div>

        <div className="dialog-list">
          <div className="dialog-item">
            <strong>Authentication &amp; Hashing</strong>
            <p>{authLabel}. Passwords never leave your device.</p>
          </div>
          <div className="dialog-item">
            <strong>Storage Scope</strong>
            <p>{app.persistenceNote}</p>
          </div>
          <div className="dialog-item">
            <strong>Network &amp; Third-Party Links</strong>
            <p>{app.liveNetworkNote}</p>
          </div>
          <div className="dialog-item">
            <strong>Ads, Analytics &amp; Permissions</strong>
            <p>
              Zero ads, zero third-party analytics SDKs, and no sensitive device
              permissions requested.
            </p>
          </div>
        </div>

        <div className="dialog-footer">
          <button type="button" className="btn-ghost" onClick={onClose}>
            Close
          </button>
          <Link
            to={`/${app.slug}/privacy`}
            className="btn-primary"
            onClick={onClose}
          >
            Open Full Policy →
          </Link>
        </div>
      </div>
    </div>
  );
}
