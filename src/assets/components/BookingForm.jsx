
import { useState } from "react";
import "./BookingForm.css";
function BookingForm() {
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");
  const [travelers, setTravelers] = useState(1);
  const [name, setName] = useState("");

  const handleBooking = (e) => {
    e.preventDefault();

    alert(
      `Booking Request Successful!
      Name: ${name}
      Destination: ${destination}
      Date: ${date}
      Travelers: ${travelers}`
    );
  };

  return (
    <section className="booking-section">

      <form onSubmit={handleBooking}>
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <select
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          required
        >
          <option value="">Select Destination</option>
          <option value="Bali">Bali</option>
          <option value="Maldives">Maldives</option>
          <option value="Paris">Paris</option>
          <option value="Dubai">Dubai</option>
          <option value="Goa">Goa</option>
        </select>

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />

        <input
          type="number"
          min="1"
          value={travelers}
          onChange={(e) => setTravelers(e.target.value)}
          required
        />

        <button type="submit">
          Book Now
        </button>
      </form>
    </section>
  );
}

export default BookingForm;
