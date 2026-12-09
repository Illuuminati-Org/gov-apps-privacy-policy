import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { PolicyQuickDialog } from '../components/PolicyQuickDialog';
import {
  APPS_PRIVACY_DATA,
  type AppPrivacySpec,
} from '../data/appsPrivacyData';

type FilterMode = 'all' | 'offline' | 'persistent' | 'links' | 'network';

export function HomePage() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<FilterMode>('all');
  const [selectedApp, setSelectedApp] = useState<AppPrivacySpec | null>(null);

  const filteredApps = useMemo(() => {
    const q = query.trim().toLowerCase();
    return APPS_PRIVACY_DATA.filter((app) => {
      if (filter === 'offline' && app.usesLiveHttp) return false;
      if (filter === 'persistent' && !app.usesSharedPreferences) return false;
      if (filter === 'links' && !app.usesUrlLauncher) return false;
      if (filter === 'network' && !app.usesLiveHttp) return false;

      if (!q) return true;
      return (
        app.name.toLowerCase().includes(q) ||
        app.slug.toLowerCase().includes(q) ||
        app.packageId.toLowerCase().includes(q) ||
        app.tagline.toLowerCase().includes(q)
      );
    });
  }, [query, filter]);

  return (
    <>
      <section className="hero">
        <div className="container">
          <span className="eyebrow">Illuuminati Org · 17 Civic Applications</span>
          <h1>Privacy Policies</h1>
          <p className="hero-lead">
            Transparent, application-specific privacy disclosures for all 17
            Nepal civic and public-data Flutter apps. Every app runs without
            advertising, analytics trackers, or remote user profiling.
          </p>
          <div className="summary-strip">
            <span className="pill-stat">17 Apps</span>
            <span className="pill-stat">Zero Ads &amp; Trackers</span>
            <span className="pill-stat">Local PBKDF2 Auth</span>
            <span className="pill-stat">No Sensitive Permissions</span>
          </div>
        </div>
      </section>

      <section className="container">
        <div className="controls">
          <input
            type="search"
            className="search-input"
            placeholder="Search app name, slug, or package ID..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search applications"
          />
          <div className="filter-group" role="group" aria-label="Filter apps">
            {(
              [
                ['all', 'All (17)'],
                ['offline', 'Offline Data'],
                ['persistent', 'Device Storage'],
                ['links', 'External Links'],
                ['network', 'Live API'],
              ] as [FilterMode, string][]
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                className={`filter-btn ${filter === key ? 'active' : ''}`}
                onClick={() => setFilter(key)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {filteredApps.length === 0 ? (
          <div className="empty-state">
            No applications match “{query}”. Clear the search or filter to view
            all 17 privacy policies.
          </div>
        ) : (
          <div className="apps-grid">
            {filteredApps.map((app) => (
              <article key={app.slug} className="app-card">
                <div className="app-card-top">
                  <h2 className="app-card-title">{app.name}</h2>
                  <div className="app-pkg">{app.packageId}</div>
                  <p className="app-tagline">{app.tagline}</p>
                </div>

                <div className="app-tags">
                  <span className="tag">
                    {app.usesLiveHttp ? 'Open-Meteo Weather' : 'Offline Data'}
                  </span>
                  <span className="tag">
                    {app.usesSharedPreferences
                      ? 'Local Preferences'
                      : 'Session Memory'}
                  </span>
                  {app.usesUrlLauncher && (
                    <span className="tag">External Links</span>
                  )}
                </div>

                <div className="app-card-actions">
                  <button
                    type="button"
                    className="btn-ghost"
                    onClick={() => setSelectedApp(app)}
                  >
                    Quick View
                  </button>
                  <Link to={`/${app.slug}/privacy`} className="btn-primary">
                    Privacy Policy →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <PolicyQuickDialog
        app={selectedApp}
        onClose={() => setSelectedApp(null)}
      />
    </>
  );
}
