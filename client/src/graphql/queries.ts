import { gql } from '@apollo/client';

export const GET_EVENTS = gql`
  query GetEvents {
    events {
      id
      name
      date
    }
  }
`;

export const GET_FEEDBACK = gql`
  query GetFeedback($eventId: ID, $minRating: Int, $maxRating: Int, $limit: Int, $offset: Int) {
    feedback(eventId: $eventId, minRating: $minRating, maxRating: $maxRating, limit: $limit, offset: $offset) {
      items {
        id
        userName
        text
        rating
        createdAt
        event {
          id
          name
        }
      }
      totalCount
      hasMore
    }
  }
`;
