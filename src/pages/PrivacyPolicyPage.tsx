import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  APPS_PRIVACY_DATA,
  EFFECTIVE_DATE,
  GITHUB_ORG_URL,
  PUBLISHER_EMAIL,
  PUBLISHER_NAME,
  findAppBySlug,
} from '../data/appsPrivacyData';

export function PrivacyPolicyPage() {
  const { appname = '' } = useParams<{ appname: string }>();
  const app = findAppBySlug(appname);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0 });
    if (app) {
      document.title = `${app.name} — Privacy Policy`;
    } else {
      document.title = 'Policy Not Found — Gov Apps Nepal';
    }
  }, [app]);

  if (!app) {
    return (
      <div className="container" style={{ padding: '64px 20px' }}>
        <h1>Privacy Policy Not Found</h1>
        <p style={{ color: 'var(--ink-secondary)', marginBottom: 20 }}>
          No privacy policy was found for “{appname}”.
        </p>
        <Link to="/" className="btn-primary">
          ← Return to All 17 Apps
        </Link>
      </div>
    );
  }

  const idx = APPS_PRIVACY_DATA.findIndex((a) => a.slug === app.slug);
  const prevApp = idx > 0 ? APPS_PRIVACY_DATA[idx - 1] : null;
  const nextApp =
    idx < APPS_PRIVACY_DATA.length - 1 ? APPS_PRIVACY_DATA[idx + 1] : null;

  const authDescription =
    app.authIdentifier === 'username'
      ? 'an optional local username and password'
      : app.authIdentifier === 'displayName_email'
        ? 'an optional local display name, email address, and password'
        : 'an optional local email address and password';

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="container">
      <div className="policy-toolbar">
        <Link to="/" className="back-link">
          ← All 17 Apps
        </Link>
        <div className="toolbar-actions">
          <button type="button" className="btn-ghost" onClick={handleCopyLink}>
            {copied ? 'Copied URL' : 'Copy Link'}
          </button>
          <button
            type="button"
            className="btn-ghost"
            onClick={() => window.print()}
          >
            Print / PDF
          </button>
        </div>
      </div>

      <div className="policy-layout">
        <aside className="policy-toc" aria-label="Policy sections">
          <p className="toc-label">Contents</p>
          <ul className="toc-list">
            <li>
              <a href="#overview">1. Overview</a>
            </li>
            <li>
              <a href="#bundled-data">2. Bundled Public Data</a>
            </li>
            <li>
              <a href="#authentication">3. Account &amp; Security</a>
            </li>
            <li>
              <a href="#storage">4. On-Device Storage</a>
            </li>
            <li>
              <a href="#network">5. Network &amp; Links</a>
            </li>
            <li>
              <a href="#permissions">6. Permissions &amp; Trackers</a>
            </li>
            <li>
              <a href="#children">7. Children&apos;s Privacy</a>
            </li>
            <li>
              <a href="#contact">8. Deletion &amp; Contact</a>
            </li>
          </ul>
        </aside>

        <article className="policy-article">
          <span className="eyebrow">Privacy Policy</span>
          <h1>{app.name}</h1>
          <p className="hero-lead">{app.tagline}</p>

          <div className="policy-meta-grid">
            <div className="meta-cell">
              <span>Package Identifier</span>
              <strong style={{ fontFamily: 'var(--font-mono)' }}>
                {app.packageId}
              </strong>
            </div>
            <div className="meta-cell">
              <span>App Version</span>
              <strong>{app.version}</strong>
            </div>
            <div className="meta-cell">
              <span>Effective Date</span>
              <strong>{EFFECTIVE_DATE}</strong>
            </div>
            <div className="meta-cell">
              <span>Publisher</span>
              <strong>{PUBLISHER_NAME}</strong>
            </div>
          </div>

          <section id="overview" className="policy-section">
            <h2>1. Overview</h2>
            <p>
              This Privacy Policy explains how <strong>{app.name}</strong> (
              <code>{app.packageId}</code>) handles information when you use the
              application on Android or iOS. The app is designed on a strict
              privacy-first, offline-capable architecture: we do not sell user
              data, display advertisements, or embed third-party behavioral
              analytics SDKs.
            </p>
          </section>

          <section id="bundled-data" className="policy-section">
            <h2>2. Bundled Public &amp; Civic Data</h2>
            <p>
              All core reference datasets are bundled locally inside the
              application package so you can browse without creating an account:
            </p>
            <p>{app.bundledDataSummary}</p>
          </section>

          <section id="authentication" className="policy-section">
            <h2>3. Local Account &amp; Authentication</h2>
            <p>
              {app.name} provides optional local sign-in using {authDescription}
              . Authentication runs entirely on your device:
            </p>
            <ul>
              <li>
                Passwords are never stored in plain text; they are hashed
                locally using PBKDF2-HMAC-SHA256 (100,000 iterations) with a
                per-account 16-byte random salt.
              </li>
              <li>
                After 5 consecutive failed sign-in attempts, local sign-in is
                temporarily locked for 5 minutes to protect against brute-force
                guesses.
              </li>
              <li>
                No account credentials or authentication tokens are transmitted
                to any remote backend server.
              </li>
            </ul>
          </section>

          <section id="storage" className="policy-section">
            <h2>4. On-Device Storage &amp; Data Retention</h2>
            <p>{app.persistenceNote}</p>
            <p>
              Because no user data is uploaded to developer servers, you remain
              in full control of all locally stored preferences and session
              state.
            </p>
          </section>

          <section id="network" className="policy-section">
            <h2>5. Network Access &amp; Third-Party Links</h2>
            <p>{app.liveNetworkNote}</p>
            <p>{app.externalLinksNote}</p>
            <p>
              On Android builds distributed via Google Play, {app.name} includes
              Google Play In-App Updates (<code>in_app_update</code>) to check
              whether a newer app release is available on Google Play. This
              check is handled by Google Play Services and is a no-op on iOS and
              sideloaded builds.
            </p>
          </section>

          <section id="permissions" className="policy-section">
            <h2>6. Device Permissions &amp; Trackers</h2>
            <ul>
              <li>
                <strong>No sensitive permissions:</strong> {app.name} does not
                request access to your camera, microphone, contacts, SMS, call
                logs, or background GPS location.
              </li>
              <li>
                <strong>Zero third-party tracking:</strong> There are no ad
                networks, cross-app identifiers, or telemetry SDKs embedded in
                the app.
              </li>
            </ul>
          </section>

          <section id="children" className="policy-section">
            <h2>7. Children&apos;s Privacy</h2>
            <p>
              {app.name} does not knowingly collect personal information from
              children under 13 (or the applicable age in your jurisdiction).
              All civic and educational reference content can be viewed without
              providing any personal details.
            </p>
          </section>

          <section id="contact" className="policy-section">
            <h2>8. Data Deletion &amp; Contact</h2>
            <p>
              To remove all local data stored by {app.name}, clear the
              app&apos;s storage in your device settings or uninstall the
              application.
            </p>
            <p>
              For privacy questions or inquiries regarding{' '}
              <code>{app.packageId}</code>, contact{' '}
              <strong>{PUBLISHER_NAME}</strong> at{' '}
              <a
                href={`mailto:${PUBLISHER_EMAIL}`}
                style={{ textDecoration: 'underline' }}
              >
                {PUBLISHER_EMAIL}
              </a>{' '}
              or review the source repository at{' '}
              <a
                href={app.repoUrl}
                target="_blank"
                rel="noreferrer"
                style={{ textDecoration: 'underline' }}
              >
                {app.repoUrl}
              </a>{' '}
              (organization:{' '}
              <a
                href={GITHUB_ORG_URL}
                target="_blank"
                rel="noreferrer"
                style={{ textDecoration: 'underline' }}
              >
                {GITHUB_ORG_URL}
              </a>
              ).
            </p>
          </section>

          <nav className="policy-pager" aria-label="Adjacent app policies">
            {prevApp ? (
              <Link to={`/${prevApp.slug}/privacy`} className="btn-ghost">
                ← {prevApp.name}
              </Link>
            ) : (
              <span />
            )}
            {nextApp ? (
              <Link to={`/${nextApp.slug}/privacy`} className="btn-ghost">
                {nextApp.name} →
              </Link>
            ) : (
              <span />
            )}
          </nav>
        </article>
      </div>
    </div>
  );
}
