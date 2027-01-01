import React, { useEffect, useState } from "react";
import { enquirySource, whatsappLink } from "../site.js";

const toInputDate = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
const nextDay = (value) => {
  const [year, month, day] = value.split("-").map(Number);
  return toInputDate(new Date(year, month - 1, day + 1));
};
const readable = (value) => {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
};

export default function BookingBar() {
  const [today, setToday] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");
  // Set after load, because the page is prerendered on an earlier day.
  useEffect(() => setToday(toInputDate(new Date())), []);

  function changeCheckIn(value) {
    setCheckIn(value);
    if (value && checkOut && checkOut <= value) setCheckOut(nextDay(value));
  }

  function submit(event) {
    event.preventDefault();
    window.gondwanaTrack?.("form_attempt", { form_id: "quick-enquiry" });
    window.gondwanaTrack?.("contact_click", { channel: "whatsapp", section: "booking_bar" });
    window.location.href = whatsappLink(`Hello Gondwana, please check room availability.\nCheck-in: ${readable(checkIn)}\nCheck-out: ${readable(checkOut)}\nGuests: ${guests}\nSource: ${enquirySource()}`);
  }

  return <form className="booking-bar" id="quick-enquiry" onSubmit={submit} aria-label="Check availability">
    <label>Check-in<input type="date" name="checkin" required min={today || undefined} value={checkIn} onChange={(event) => changeCheckIn(event.target.value)} /></label>
    <label>Check-out<input type="date" name="checkout" required min={checkIn ? nextDay(checkIn) : today || undefined} value={checkOut} onChange={(event) => setCheckOut(event.target.value)} /></label>
    <label>Guests<select name="guests" value={guests} onChange={(event) => setGuests(event.target.value)}>{["1", "2", "3", "4", "5", "6", "7 to 10", "More than 10"].map((count) => <option key={count}>{count}</option>)}</select></label>
    <button className="button button-gold" type="submit">Check availability</button>
    <p>Opens WhatsApp with your dates filled in. Nothing is booked until the resort confirms.</p>
  </form>;
}
