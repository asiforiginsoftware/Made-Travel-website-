import { BrowserRouter } from 'react-router-dom';
import './App.css'
import Navbar from './assets/components/navbar.jsx'
import TravelHero from './assets/components/TravelHero.jsx';
import TravelDetails from './assets/components/TravelDetails.jsx';
import Footer from '../src/assets/components/Footer.jsx'
import BookingForm from './assets/components/BookingForm.jsx';
import ClientFeedback from './assets/components/ClientFeedback.jsx'; 
import HolidaySection from './assets/components/HolidaySection.jsx';


function App() {
  return (
    <BrowserRouter>

      <Navbar />
      <TravelHero />
      <TravelDetails />
      <HolidaySection />
      <ClientFeedback />
      <main>
        <BookingForm />
      </main>

      <Footer />

    </BrowserRouter>
  );
}

export default App;
