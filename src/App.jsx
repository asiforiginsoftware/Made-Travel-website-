
import './App.css';
import { useEffect } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation
} from 'react-router-dom';

// Components
import Navbar from './assets/components/navbar.jsx';
import TravelHero from './assets/components/TravelHero.jsx';
import TripDetails from './assets/components/TravelDetails.jsx';
import Footer from './assets/components/Footer.jsx';
import AboutPage from './assets/components/AboutPage.jsx';
import ClientFeedback from './assets/components/ClientFeedback.jsx';
import BookingForm from './assets/components/BookingForm.jsx';
import UpcomingTrips from './assets/components/UpcomingTrips.jsx';
import HolidaySection from './assets/components/HolidaySection.jsx';
import Contact from './assets/components/Contact.jsx';
import Destinations from './assets/components/Destinations.jsx';

// Package Pages
import PackagesPage from './assets/components/PackagesPage.jsx';
import PackageDetails from './assets/components/PackageDetails.jsx';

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
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <Navbar />

      {/* Booking popup works across all pages */}
      <BookingForm />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/about" element={<AboutPage />} />

        <Route path="/contact" element={<Contact />} />

        <Route path="/destinations" element={<Destinations />} />

        <Route path="/packages" element={<PackagesPage />} />

        {/* Individual Package Details Pages */}
        <Route path="/packages/:slug" element={<PackageDetails />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
