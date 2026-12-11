import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navbar from './assets/components/navbar.jsx';
import TravelHero from './assets/components/TravelHero.jsx';
import TripDetails from '../src/assets/components/TravelDetails.jsx';
import Footer from './assets/components/Footer.jsx';
import AboutPage from './assets/components/AboutPage.jsx';
import ClientFeedback from './assets/components/ClientFeedback.jsx';
import BookingForm from './assets/components/BookingForm.jsx';
import UpcomingTrips from './assets/components/UpcomingTrips.jsx';
import HolidaySection from './assets/components/HolidaySection.jsx';
import PopularPackages from './assets/components/PopularPackages.jsx';
import Contact from './assets/components/Contact.jsx';





function Home() {
  return (
    <>
      <TravelHero />

      <BookingForm />
      <TripDetails />
      <HolidaySection />
      <UpcomingTrips />
      <ClientFeedback /> 
      <PopularPackages />
      
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutPage />} />
      </Routes>

      <Routes>
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
