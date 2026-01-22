import React, { useState, useEffect } from 'react';
import { useQuery, useSubscription } from '@apollo/client';
import { GET_FEEDBACK } from '../graphql/queries';
import { FEEDBACK_ADDED } from '../graphql/subscriptions';
import { FeedbackFilters } from './FeedbackFilters';
import { StarRating } from './StarRating';

interface Feedback {
  id: string;
  userName: string;
  text: string;
  rating: number;
  createdAt: string;
  event: {
    id: string;
    name: string;
  };
}

interface FeedbackData {
  feedback: {
    items: Feedback[];
    totalCount: number;
    hasMore: boolean;
  };
}

const LIMIT = 5;

export const FeedbackStream: React.FC = () => {
  const [eventId, setEventId] = useState('');
  const [minRating, setMinRating] = useState(0);
  const [maxRating, setMaxRating] = useState(0);
  const [offset, setOffset] = useState(0);

  const { loading, data, fetchMore, refetch } = useQuery<FeedbackData>(GET_FEEDBACK, {
    variables: {
      eventId: eventId || undefined,
      minRating: minRating || undefined,
      maxRating: maxRating || undefined,
      limit: LIMIT,
      offset: 0,
    },
  });

  // Reset offset when filters change
  useEffect(() => {
    setOffset(0);
    refetch({
      eventId: eventId || undefined,
      minRating: minRating || undefined,
      maxRating: maxRating || undefined,
      limit: LIMIT,
      offset: 0,
    });
  }, [eventId, minRating, maxRating, refetch]);

  // Subscribe to new feedback
  useSubscription(FEEDBACK_ADDED, {
    variables: { eventId: eventId || undefined },
    onData: ({ client, data: subData }) => {
      if (!subData.data) return;

      const newFeedback = subData.data.feedbackAdded;

      // Check if the feedback matches the current filters
      if (minRating && newFeedback.rating < minRating) return;
      if (maxRating && newFeedback.rating > maxRating) return;

      // Update the cache with the new feedback
      const existingData = client.readQuery<FeedbackData>({
        query: GET_FEEDBACK,
        variables: {
          eventId: eventId || undefined,
          minRating: minRating || undefined,
          maxRating: maxRating || undefined,
          limit: LIMIT,
          offset: 0,
        },
      });

      if (existingData) {
        client.writeQuery({
          query: GET_FEEDBACK,
          variables: {
            eventId: eventId || undefined,
            minRating: minRating || undefined,
            maxRating: maxRating || undefined,
            limit: LIMIT,
            offset: 0,
          },
          data: {
            feedback: {
              ...existingData.feedback,
              items: [newFeedback, ...existingData.feedback.items],
              totalCount: existingData.feedback.totalCount + 1,
            },
          },
        });
      }
    },
  });

  const handleLoadMore = () => {
    const newOffset = offset + LIMIT;
    setOffset(newOffset);
    fetchMore({
      variables: {
        offset: newOffset,
      },
      updateQuery: (prev, { fetchMoreResult }) => {
        if (!fetchMoreResult) return prev;
        return {
          feedback: {
            ...fetchMoreResult.feedback,
            items: [...prev.feedback.items, ...fetchMoreResult.feedback.items],
          },
        };
      },
    });
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  return (
    <div className="feedback-stream">
      <h2>Feedback Stream</h2>

      <FeedbackFilters
        eventId={eventId}
        minRating={minRating}
        maxRating={maxRating}
        onEventChange={setEventId}
        onMinRatingChange={setMinRating}
        onMaxRatingChange={setMaxRating}
      />

      {loading && !data ? (
        <p className="loading">Loading feedback...</p>
      ) : (
        <>
          <p className="total-count">
            Showing {data?.feedback.items.length || 0} of {data?.feedback.totalCount || 0} feedback entries
          </p>

          <div className="feedback-list">
            {data?.feedback.items.map((feedback) => (
              <div key={feedback.id} className="feedback-card">
                <div className="feedback-header">
                  <span className="user-name">{feedback.userName}</span>
                  <StarRating rating={feedback.rating} readonly />
                </div>
                <div className="feedback-event">{feedback.event.name}</div>
                <p className="feedback-text">{feedback.text}</p>
                <span className="feedback-date">{formatDate(feedback.createdAt)}</span>
              </div>
            ))}
          </div>

          {data?.feedback.hasMore && (
            <button onClick={handleLoadMore} className="load-more">
              Load More
            </button>
          )}
        </>
      )}
    </div>
  );
};
