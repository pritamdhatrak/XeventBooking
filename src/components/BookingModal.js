import React, { useState } from "react";
import { saveBooking } from "../utils";

const timeSlots = [
  { label: "Morning", value: "09:00 AM" },
  { label: "Afternoon", value: "01:00 PM" },
  { label: "Evening", value: "07:00 PM" },
];

export default function BookingModal({ event, onClose }) {
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [time, setTime] = useState(timeSlots[0].value);
  const [email, setEmail] = useState("");
  const [success, setSuccess] = useState(false);

  const today = new Date();
  const maxDate = new Date();
  maxDate.setDate(today.getDate() + 7);

  const handleSubmit = (e) => {
    e.preventDefault();
    saveBooking({
      eventName: event.eventName,
      rating: event.rating,
      address: event.address,
      city: event.city,
      state: event.state,
      bookingDate: new Date(date).toISOString(),
      bookingTime: time,
      bookingEmail: email,
    });
    setSuccess(true);
    setTimeout(onClose, 1000);
  };

  return (
    <div className="modal">
      <form onSubmit={handleSubmit} className="modal-content">
        <h3>Book: {event.eventName}</h3>
        <label>
          <p>Today</p>
          <input
            type="date"
            value={date}
            min={today.toISOString().split("T")[0]}
            max={maxDate.toISOString().split("T")[0]}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </label>
        <div>
          <p>Morning</p>
          <input
            type="radio"
            name="time"
            value="09:00 AM"
            checked={time === "09:00 AM"}
            onChange={() => setTime("09:00 AM")}
          />
          <p>Afternoon</p>
          <input
            type="radio"
            name="time"
            value="01:00 PM"
            checked={time === "01:00 PM"}
            onChange={() => setTime("01:00 PM")}
          />
          <p>Evening</p>
          <input
            type="radio"
            name="time"
            value="07:00 PM"
            checked={time === "07:00 PM"}
            onChange={() => setTime("07:00 PM")}
          />
        </div>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          required
          onChange={(e) => setEmail(e.target.value)}
        />
        <button type="submit">Confirm Booking</button>
        {success && <p>Booking Successful!</p>}
        <button type="button" onClick={onClose}>Close</button>
      </form>
    </div>
  );
}
