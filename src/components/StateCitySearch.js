import React, { useEffect, useState } from "react";
import EventList from "./EventList";

export default function StateCitySearch() {
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [selectedState, setSelectedState] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    fetch("https://eventdata.onrender.com/states")
      .then((res) => res.json())
      .then((data) => setStates(data))
      .catch(() => setStates([]));
  }, []);

  useEffect(() => {
    if (selectedState) {
      fetch("https://eventdata.onrender.com/cities/" + selectedState)
        .then((res) => res.json())
        .then((data) => setCities(data))
        .catch(() => setCities([]));
    } else {
      setCities([]);
    }
  }, [selectedState]);

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSearched(true);
    setEvents([]);
    try {
      const res = await fetch(
        "https://eventdata.onrender.com/events?state=" + selectedState + "&city=" + selectedCity
      );
      const data = await res.json();
      setEvents(data);
    } catch {
      setEvents([]);
    }
    setLoading(false);
  };

  return (
    <div className="search-section">
      <form onSubmit={handleSearch} className="search-form">
        <div id="state" className="dropdown">
          <label>State</label>
          <select
            value={selectedState}
            onChange={(e) => {
              setSelectedState(e.target.value);
              setSelectedCity("");
            }}
            required
          >
            <option value="">Select State</option>
            {states.map((state) => (
              <option key={state} value={state}>{state}</option>
            ))}
          </select>
        </div>
        <div id="city" className="dropdown">
          <label>City</label>
          <select
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            required
            disabled={!selectedState}
          >
            <option value="">Select City</option>
            {cities.map((city) => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>
        </div>
        <button id="searchBtn" type="submit">Search</button>
      </form>
      {searched && (
        <EventList
          events={events}
          loading={loading}
          city={selectedCity}
        />
      )}
    </div>
  );
}
