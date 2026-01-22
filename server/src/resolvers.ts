import { PubSub } from 'graphql-subscriptions';
import { events, feedbackList, addFeedback, getEventById, Feedback } from './data';

export const pubsub = new PubSub();
const FEEDBACK_ADDED = 'FEEDBACK_ADDED';

interface FeedbackQueryArgs {
  eventId?: string;
  minRating?: number;
  maxRating?: number;
  limit?: number;
  offset?: number;
}

interface SubmitFeedbackArgs {
  eventId: string;
  userName: string;
  text: string;
  rating: number;
}

interface FeedbackAddedArgs {
  eventId?: string;
}

export const resolvers = {
  Query: {
    events: () => events,
    feedback: (_: unknown, args: FeedbackQueryArgs) => {
      const { eventId, minRating, maxRating, limit = 10, offset = 0 } = args;

      let filtered = [...feedbackList];

      if (eventId) {
        filtered = filtered.filter(f => f.eventId === eventId);
      }

      if (minRating !== undefined) {
        filtered = filtered.filter(f => f.rating >= minRating);
      }

      if (maxRating !== undefined) {
        filtered = filtered.filter(f => f.rating <= maxRating);
      }

      // Sort by createdAt descending (newest first)
      filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

      const totalCount = filtered.length;
      const paginatedItems = filtered.slice(offset, offset + limit);
      const hasMore = offset + limit < totalCount;

      return {
        items: paginatedItems,
        totalCount,
        hasMore,
      };
    },
  },

  Mutation: {
    submitFeedback: (_: unknown, args: SubmitFeedbackArgs) => {
      const { eventId, userName, text, rating } = args;

      if (rating < 1 || rating > 5) {
        throw new Error('Rating must be between 1 and 5');
      }

      const event = getEventById(eventId);
      if (!event) {
        throw new Error('Event not found');
      }

      const newFeedback = addFeedback(eventId, userName, text, rating);

      pubsub.publish(FEEDBACK_ADDED, { feedbackAdded: newFeedback });

      return newFeedback;
    },
  },

  Subscription: {
    feedbackAdded: {
      subscribe: (_: unknown, args: FeedbackAddedArgs) => {
        const asyncIterator = pubsub.asyncIterator([FEEDBACK_ADDED]);

        if (!args.eventId) {
          return asyncIterator;
        }

        // Filter by eventId if provided
        return {
          [Symbol.asyncIterator]() {
            return {
              async next() {
                while (true) {
                  const result = await asyncIterator.next();
                  if (result.done) {
                    return result;
                  }
                  const value = result.value as { feedbackAdded: Feedback };
                  const feedback = value.feedbackAdded;
                  if (feedback.eventId === args.eventId) {
                    return result;
                  }
                }
              },
              return() {
                return asyncIterator.return?.() ?? Promise.resolve({ value: undefined, done: true });
              },
              throw(error: Error) {
                return asyncIterator.throw?.(error) ?? Promise.reject(error);
              },
            };
          },
        };
      },
    },
  },

  Feedback: {
    event: (parent: Feedback) => {
      return getEventById(parent.eventId);
    },
  },
};
