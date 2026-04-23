"use client";

import { useState } from "react";

export default function Home() {
  const [event, setEvent] = useState("");
  const [date, setDate] = useState("");
  const [events, setEvents] = useState<
    { event: string; date: string }[]
  >([]);

  const addEvent = () => {
    if (!event || !date) return;

    setEvents([...events, { event, date }]);
    setEvent("");
    setDate("");
  };

  const deleteEvent = (index: number) => {
    setEvents(events.filter((_, i) => i !== index));
  };

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1>📅 Event Reminder</h1>

      <input
        placeholder="Event name"
        value={event}
        onChange={(e) => setEvent(e.target.value)}
        style={{ padding: "10px", marginRight: "10px" }}
      />

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        style={{ padding: "10px", marginRight: "10px" }}
      />

      <button onClick={addEvent} style={{ padding: "10px" }}>
        Add Event
      </button>

      <div style={{ marginTop: "20px" }}>
        {events.length === 0 && <p>No events added</p>}

        {events.map((e, i) => (
          <div
            key={i}
            style={{
              border: "1px solid gray",
              padding: "10px",
              marginTop: "10px",
            }}
          >
            <p>📌 {e.event}</p>
            <p>📆 {e.date}</p>

            <button onClick={() => deleteEvent(i)}>❌ Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}