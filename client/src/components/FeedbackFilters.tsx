import React from 'react';
import { EventSelect } from './EventSelect';

interface FeedbackFiltersProps {
  eventId: string;
  minRating: number;
  maxRating: number;
  onEventChange: (eventId: string) => void;
  onMinRatingChange: (minRating: number) => void;
  onMaxRatingChange: (maxRating: number) => void;
}

export const FeedbackFilters: React.FC<FeedbackFiltersProps> = ({
  eventId,
  minRating,
  maxRating,
  onEventChange,
  onMinRatingChange,
  onMaxRatingChange,
}) => {
  const handleMinChange = (value: number) => {
    onMinRatingChange(value);
    // If min exceeds max, adjust max to match
    if (value > 0 && maxRating > 0 && value > maxRating) {
      onMaxRatingChange(value);
    }
  };

  const handleMaxChange = (value: number) => {
    onMaxRatingChange(value);
    // If max is below min, adjust min to match
    if (value > 0 && minRating > 0 && value < minRating) {
      onMinRatingChange(value);
    }
  };

  return (
    <div className="feedback-filters">
      <div className="filter-group">
        <label>Filter by Event</label>
        <EventSelect
          selectedEventId={eventId}
          onEventChange={onEventChange}
          allowAll
        />
      </div>

      <div className="filter-group">
        <label>Min Rating</label>
        <select
          value={minRating}
          onChange={(e) => handleMinChange(Number(e.target.value))}
        >
          <option value={0}>Any</option>
          <option value={1}>1 star</option>
          <option value={2}>2 stars</option>
          <option value={3}>3 stars</option>
          <option value={4}>4 stars</option>
          <option value={5}>5 stars</option>
        </select>
      </div>

      <div className="filter-group">
        <label>Max Rating</label>
        <select
          value={maxRating}
          onChange={(e) => handleMaxChange(Number(e.target.value))}
        >
          <option value={0}>Any</option>
          <option value={1}>1 star</option>
          <option value={2}>2 stars</option>
          <option value={3}>3 stars</option>
          <option value={4}>4 stars</option>
          <option value={5}>5 stars</option>
        </select>
      </div>
    </div>
  );
};
