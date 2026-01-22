import React, { useState } from 'react';
import { useMutation } from '@apollo/client';
import { SUBMIT_FEEDBACK } from '../graphql/mutations';
import { EventSelect } from './EventSelect';
import { StarRating } from './StarRating';

export const FeedbackForm: React.FC = () => {
  const [eventId, setEventId] = useState('');
  const [userName, setUserName] = useState('');
  const [text, setText] = useState('');
  const [rating, setRating] = useState(0);

  const [submitFeedback, { loading }] = useMutation(SUBMIT_FEEDBACK, {
    onCompleted: () => {
      setUserName('');
      setText('');
      setRating(0);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!eventId || !userName || !text || rating === 0) {
      alert('Please fill in all fields and select a rating');
      return;
    }

    submitFeedback({
      variables: {
        eventId,
        userName,
        text,
        rating,
      },
    });
  };

  return (
    <form onSubmit={handleSubmit} className="feedback-form">
      <h2>Submit Feedback</h2>

      <div className="form-group">
        <label>Event</label>
        <EventSelect
          selectedEventId={eventId}
          onEventChange={setEventId}
        />
      </div>

      <div className="form-group">
        <label>Your Name</label>
        <input
          type="text"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          placeholder="Enter your name"
        />
      </div>

      <div className="form-group">
        <label>Your Feedback</label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Share your thoughts about the event..."
          rows={4}
        />
      </div>

      <div className="form-group">
        <label>Rating</label>
        <StarRating rating={rating} onRatingChange={setRating} />
      </div>

      <button type="submit" disabled={loading}>
        {loading ? 'Submitting...' : 'Submit Feedback'}
      </button>
    </form>
  );
};
