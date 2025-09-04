// src/components/EventsList.jsx
import React from 'react';
import '../styles/components/eventsList.scss';

const EventsList = ({ events }) => {
  if (!events || events.length === 0) {
    return <p className="no-events">No hay eventos recientes.</p>;
  }

  return (
    <ul className="events-list">
      {events.map((event, idx) => (
        <li key={idx} className="event-item">
          <span className="event-type">{event.type}</span>
          <span className="event-repo">{event.repo?.name}</span>
          <span className="event-date">
            {new Date(event.created_at).toLocaleDateString()}
          </span>
        </li>
      ))}
    </ul>
  );
};

export default EventsList;