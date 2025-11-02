import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import StateCitySearch from "./components/StateCitySearch";
import MyBookings from "./components/MyBookings";

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<StateCitySearch />} />
        <Route path="/my-bookings" element={<MyBookings />} />
      </Routes>
    </div>
  );
}

export default App;
