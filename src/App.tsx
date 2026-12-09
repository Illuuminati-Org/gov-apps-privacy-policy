import { BrowserRouter, Link, Navigate, Route, Routes } from 'react-router-dom';
import { EFFECTIVE_DATE, PUBLISHER_NAME } from './data/appsPrivacyData';
import { HomePage } from './pages/HomePage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';

export function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <div
        style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}
      >
        <header className="site-header">
          <div className="container site-header-inner">
            <Link to="/" className="brand">
              <span className="brand-mark" aria-hidden="true">
                NP
              </span>
              <span>Gov Apps Privacy</span>
            </Link>
            <span className="header-meta">17 Apps · {EFFECTIVE_DATE}</span>
          </div>
        </header>

        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/:appname/privacy" element={<PrivacyPolicyPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <footer className="site-footer">
          <div className="container site-footer-inner">
            <span>
              {PUBLISHER_NAME} · Privacy Policies for Nepal Civic Flutter Apps
            </span>
            <span>All policies effective {EFFECTIVE_DATE}</span>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
