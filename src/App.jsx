
import { useState } from 'react';
import './App.css'
import Navbar from './assets/components/navbar.jsx'
import Footer from '../src/assets/components/Footer.jsx'
import BookingForm from './assets/components/BookingForm.jsx';

function App() {
  return (
    <>
      <Navbar />
      
      <main>
        <BookingForm />
      </main>

      <Footer />
    </>
  )
}
  
export default App
