import React, { useEffect, useState } from "react";
import { getBookings } from "../utils";

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);

  // Always read from localStorage on every render
  useEffect(() => {
    setBookings(getBookings());
    // Listen for storage changes (for Cypress/localStorage test)
    const onStorage = () => setBookings(getBookings());
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  });

  return (
    <div>
      <h1>My Bookings</h1>
      {bookings.length === 0 ? (
        <p>No bookings found.</p>
      ) : (
        bookings.map((b, idx) => (
          <div key={idx} className="booking-card">
            <h3>{b.eventName}</h3>
            <p>{b.address}</p>
            <p>
              {b.city}, {b.state}
            </p>
            <p>
              Date: {new Date(b.bookingDate).toLocaleDateString()} | Time: {b.bookingTime}
            </p>
            <p>Email: {b.bookingEmail}</p>
          </div>
        ))
      )}
    </div>
  );
}
