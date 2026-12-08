import './App.css'
import Navbar from './assets/components/navbar.jsx'
import TravelHero from './assets/components/TravelHero.jsx'
import Footer from './assets/components/Footer.jsx'
import BookingForm from './assets/components/BookingForm.jsx'
import InfoAndImage from './assets/components/info and image.jsx'

function App() {
  return (
    <>
      <Navbar />
      <TravelHero />

      <main>
        <BookingForm />
        <InfoAndImage />
      </main>

      <Footer />
    </>
  )
}

export default App
