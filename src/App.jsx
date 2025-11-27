
import React, { useState } from "react";

const events = [
  { date: "2025-10-14", title: "React Exam", description: "Semester React Exam is scheduled for today." },
  { date: "2025-10-18", title: "Hackathon", description: "Annual Hackathon begins. Team up and compete!" },
  { date: "2025-10-25", title: "Project Review", description: "Final project review session with Professor." },
  { date: "2025-10-31", title: "Halloween Party", description: "College cultural event celebration." },
];

function App() {
  const [selectedDate, setSelectedDate] = useState(null);

  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth(); // 0 = January
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const handleDateClick = (day) => {
    const selected = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    setSelectedDate(selected);
  };

  const selectedEvents = events.filter((e) => e.date === selectedDate);

  return (
    <div className="app">
      <style>{`
        .app {
          text-align: center;
          font-family: Arial, sans-serif;
          margin-top: 40px;
          background-color: #fafafa;
          min-height: 100vh;
        }

        h1 {
          color: #333;
        }

        .calendar {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          gap: 10px;
          max-width: 400px;
          margin: 20px auto;
          padding: 10px;
        }

        .day {
          padding: 10px;
          border-radius: 8px;
          background-color: #f2f2f2;
          cursor: pointer;
          transition: 0.3s;
          box-shadow: 0 1px 3px rgba(0,0,0,0.1);
        }

        .day:hover {
          background-color: #ddd;
        }

        .event-day {
          background-color: #ffe599;
          font-weight: bold;
        }

        .selected {
          border: 2px solid #007bff;
          background-color: #cce5ff;
        }

        .event-details {
          margin-top: 20px;
          text-align: center;
          padding: 10px;
        }

        .event-details ul {
          list-style: none;
          padding: 0;
        }

        .event-details li {
          background-color: #e9ecef;
          margin: 5px auto;
          padding: 10px;
          max-width: 400px;
          border-radius: 8px;
          text-align: left;
        }
      `}</style>

      <h1>Interactive Calendar</h1>
      <h3>{today.toLocaleString("default", { month: "long" })} {year}</h3>

      <div className="calendar">
        {[...Array(daysInMonth)].map((_, i) => {
          const day = i + 1;
          const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
          const hasEvent = events.some((e) => e.date === dateStr);

          return (
            <div
              key={day}
              className={`day ${selectedDate === dateStr ? "selected" : ""} ${hasEvent ? "event-day" : ""}`}
              onClick={() => handleDateClick(day)}
            >
              {day}
            </div>
          );
        })}
      </div>

      <div className="event-details">
        {selectedDate ? (
          selectedEvents.length > 0 ? (
            <>
              <h3>Events on {selectedDate}:</h3>
              <ul>
                {selectedEvents.map((e, idx) => (
                  <li key={idx}>
                    <strong>{e.title}:</strong> {e.description}
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p>No events on this date.</p>
          )
        ) : (
          <p>Select a date to view events.</p>
        )}
      </div>
    </div>
  );
}

export default App;
