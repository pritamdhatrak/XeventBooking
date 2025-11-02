import React, { useState } from "react";
import BookingModal from "./BookingModal";

export default function EventCard({ event }) {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="event-card">
      <h3>{event.eventName}</h3>
      <p>{event.address}</p>
      <p>
        {event.city}, {event.state}
      </p>
      <p>Rating: {event.rating}</p>
      <button onClick={() => setShowModal(true)}>
        Book FREE Event
      </button>
      {showModal && (
        <BookingModal event={event} onClose={() => setShowModal(false)} />
      )}
    </div>
  );
}
