
import { useEffect, useState } from 'react';
import './App.css';
import { BrowserRouter, Routes, Route, useLocation, Navigate, Link } from 'react-router-dom';

import Navbar from './assets/components/navbar.jsx';
import TravelHero from './assets/components/TravelHero.jsx';
import TripDetails from './assets/components/TravelDetails.jsx';
import Footer from './assets/components/Footer.jsx';
import AboutPage from './assets/components/AboutPage.jsx';
import ClientFeedback from './assets/components/ClientFeedback.jsx';
import BookingForm from './assets/components/BookingForm.jsx';
import Login from './assets/page/Login.jsx';
import AdminDashboard from './assets/page/AdminDashboard.jsx';
import UpcomingTrips from './assets/components/UpcomingTrips.jsx';
import HolidaySection from './assets/components/HolidaySection.jsx';
import Contact from './assets/components/Contact.jsx';
import Destinations from './assets/components/Destinations.jsx';
import PopularPackages from './assets/components/PopularPackages.jsx';

// Package Pages
import PackagesPage from './assets/components/PackagesPage.jsx';
import PackageDetails from './assets/components/PackageDetails.jsx';
import { apiBaseUrl, fetchApi } from './api.js';

function RequireAdmin({ children }) {
  const location = useLocation();
  const [status, setStatus] = useState('checking');
  const [user, setUser] = useState(null);
  const [error, setError] = useState('');
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let active = true;

    async function verifyAdmin() {
      setStatus('checking');
      setError('');

      try {
        const response = await fetchApi(`${apiBaseUrl}/api/user`, {
          credentials: 'include',
          headers: { Accept: 'application/json' },
        });

        if (response.status === 401) {
          if (active) setStatus('unauthenticated');
          return;
        }

        const user = await response.json();
        if (!response.ok) {
          throw new Error(user.message || 'Could not verify administrator access.');
        }

        if (active) {
          setUser(user);
          setStatus(user.is_admin === true ? 'authorized' : 'forbidden');
        }
      } catch (verificationError) {
        if (active) {
          setError(
            verificationError instanceof Error
              ? verificationError.message
              : 'Could not verify administrator access.'
          );
          setStatus('error');
        }
      }
    }

    verifyAdmin();
    return () => {
      active = false;
    };
  }, [retryCount]);

  if (status === 'checking') {
    return (
      <main className="admin-auth-gate" aria-live="polite">
        <p>Verifying administrator access...</p>
      </main>
    );
  }

  if (status === 'unauthenticated') {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (status === 'forbidden') {
    return (
      <main className="admin-auth-gate">
        <h1>Admin access required</h1>
        <p>This account cannot access the admin dashboard.</p>
        <Link to="/">Return to the website</Link>
      </main>
    );
  }

  if (status === 'error') {
    return (
      <main className="admin-auth-gate" role="alert">
        <h1>Could not verify access</h1>
        <p>{error}</p>
        <button
          type="button"
          onClick={() => setRetryCount((current) => current + 1)}
        >
          Retry
        </button>
      </main>
    );
  }

  return typeof children === 'function' ? children(user) : children;
}

// Scroll to top when changing pages
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'instant'
    });
  }, [pathname]);

  return null;
}

// Home Page
function Home() {
  return (
    <>
      <TravelHero />

      <TripDetails />
      <HolidaySection />
      <UpcomingTrips />
      <ClientFeedback />
      <PopularPackages />
    </>
  );
}

function AppContent() {
  const { pathname } = useLocation();
  const isAdminRoute = pathname.startsWith('/admin');

  return (
    <>
      <ScrollToTop />

      {!isAdminRoute && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/destinations" element={<Destinations />} />
        <Route path="/packages" element={<PackagesPage />} />
        <Route path="/packages/:slug" element={<PackageDetails />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/admin"
          element={
            <RequireAdmin>
              {(user) => <AdminDashboard user={user} />}
            </RequireAdmin>
          }
        />
      </Routes>

      {!isAdminRoute && (
        <>
          <BookingForm />
          <Footer />
        </>
      )}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
