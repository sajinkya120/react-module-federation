
import { Suspense, lazy } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
} from 'react-router-dom';

const BillingApp = lazy(
  () => import('billing/BillingApp')
);

function Home() {
  return (
    <div>
      <h1>React Module Federation</h1>
      <p>Welcome to the Shell application.</p>
      <Link to="/billing">Go to Billing</Link>
    </div>
  );
}

function NotFound() {
  return (
    <div>
      <h2>404 - Page Not Found</h2>
      <Link to="/">Go Home</Link>
    </div>
  );
}

function Layout() {
  return (
    <div>
      <header>
        <h2>Shell Application</h2>

        <nav style={{ display: 'flex', gap: '20px' }}>
          <Link to="/">Home</Link>
          <Link to="/billing">Billing</Link>
        </nav>
      </header>

      <hr />

      <main style={{ padding: '20px' }}>
        <Suspense fallback={<div>Loading Billing Application...</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/billing/*" element={<BillingApp />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}
