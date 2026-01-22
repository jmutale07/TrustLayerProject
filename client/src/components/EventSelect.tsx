import React from 'react';
import { useQuery } from '@apollo/client';
import { GET_EVENTS } from '../graphql/queries';

interface Event {
  id: string;
  name: string;
  date: string;
}

interface EventSelectProps {
  selectedEventId: string;
  onEventChange: (eventId: string) => void;
  allowAll?: boolean;
}

export const EventSelect: React.FC<EventSelectProps> = ({
  selectedEventId,
  onEventChange,
  allowAll = false,
}) => {
  const { loading, error, data } = useQuery<{ events: Event[] }>(GET_EVENTS);

  if (loading) return <select disabled><option>Loading events...</option></select>;
  if (error) return <select disabled><option>Error loading events</option></select>;

  return (
    <select
      value={selectedEventId}
      onChange={(e) => onEventChange(e.target.value)}
      className="event-select"
    >
      {allowAll && <option value="">All Events</option>}
      {!allowAll && !selectedEventId && <option value="">Select an event...</option>}
      {data?.events.map((event) => (
        <option key={event.id} value={event.id}>
          {event.name} ({event.date})
        </option>
      ))}
    </select>
  );
};
