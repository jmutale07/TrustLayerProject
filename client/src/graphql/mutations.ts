import { gql } from '@apollo/client';

export const SUBMIT_FEEDBACK = gql`
  mutation SubmitFeedback($eventId: ID!, $userName: String!, $text: String!, $rating: Int!) {
    submitFeedback(eventId: $eventId, userName: $userName, text: $text, rating: $rating) {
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
  }
`;
