import React, { useEffect, useState, useRef } from "react";
import EventList from "./EventList";

export default function StateCitySearch() {
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [selectedState, setSelectedState] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [showStateDropdown, setShowStateDropdown] = useState(false);
  const [showCityDropdown, setShowCityDropdown] = useState(false);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const stateRef = useRef();
  const cityRef = useRef();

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

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (stateRef.current && !stateRef.current.contains(event.target)) {
        setShowStateDropdown(false);
      }
      if (cityRef.current && !cityRef.current.contains(event.target)) {
        setShowCityDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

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
        {/* Custom State Dropdown */}
        <div id="state" className="dropdown" ref={stateRef} tabIndex={0} style={{position: "relative"}}>
          <label>State</label>
          <div
            className="dropdown-selected"
            onClick={() => setShowStateDropdown((v) => !v)}
            style={{
              border: "1px solid #bdbdbd",
              borderRadius: "6px",
              padding: "0.5rem",
              background: "#f7faff",
              cursor: "pointer",
              minWidth: "150px"
            }}
          >
            {selectedState || "Select State"}
          </div>
          {showStateDropdown && (
            <ul className="dropdown-list" style={{
              listStyle: "none",
              margin: 0,
              padding: 0,
              border: "1px solid #bdbdbd",
              borderRadius: "6px",
              background: "#fff",
              position: "absolute",
              zIndex: 10,
              maxHeight: "200px",
              overflowY: "auto",
              width: "100%"
            }}>
              {states.map((state) => (
                <li
                  key={state}
                  style={{ padding: "0.5rem", cursor: "pointer" }}
                  onClick={() => {
                    setSelectedState(state);
                    setSelectedCity("");
                    setShowStateDropdown(false);
                  }}
                >
                  {state}
                </li>
              ))}
            </ul>
          )}
        </div>
        {/* Custom City Dropdown */}
        <div id="city" className="dropdown" ref={cityRef} tabIndex={0} style={{position: "relative"}}>
          <label>City</label>
          <div
            className="dropdown-selected"
            onClick={() => selectedState && setShowCityDropdown((v) => !v)}
            style={{
              border: "1px solid #bdbdbd",
              borderRadius: "6px",
              padding: "0.5rem",
              background: "#f7faff",
              cursor: selectedState ? "pointer" : "not-allowed",
              minWidth: "150px",
              color: selectedState ? "#000" : "#aaa"
            }}
          >
            {selectedCity || "Select City"}
          </div>
          {showCityDropdown && (
            <ul className="dropdown-list" style={{
              listStyle: "none",
              margin: 0,
              padding: 0,
              border: "1px solid #bdbdbd",
              borderRadius: "6px",
              background: "#fff",
              position: "absolute",
              zIndex: 10,
              maxHeight: "200px",
              overflowY: "auto",
              width: "100%"
            }}>
              {cities.map((city) => (
                <li
                  key={city}
                  style={{ padding: "0.5rem", cursor: "pointer" }}
                  onClick={() => {
                    setSelectedCity(city);
                    setShowCityDropdown(false);
                  }}
                >
                  {city}
                </li>
              ))}
            </ul>
          )}
        </div>
        <button id="searchBtn" type="submit" disabled={!selectedState || !selectedCity}>Search</button>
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
