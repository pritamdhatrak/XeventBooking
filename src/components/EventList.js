import React from "react";
import EventCard from "./EventCard";

export default function EventList({ events, loading, city }) {
  if (loading) return <p>Loading events...</p>;
  if (!events) return null;

  return (
    <div>
      <h1>
        {events.length} events available in {city}
      </h1>
      <div className="event-list">
        {events.map((event, idx) => (
          <EventCard key={idx} event={event} />
        ))}
      </div>
    </div>
  );
}
