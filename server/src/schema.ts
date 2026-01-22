export const typeDefs = `#graphql
  type Event {
    id: ID!
    name: String!
    date: String!
  }

  type Feedback {
    id: ID!
    event: Event!
    userName: String!
    text: String!
    rating: Int!
    createdAt: String!
  }

  type FeedbackConnection {
    items: [Feedback!]!
    totalCount: Int!
    hasMore: Boolean!
  }

  type Query {
    events: [Event!]!
    feedback(eventId: ID, minRating: Int, maxRating: Int, limit: Int, offset: Int): FeedbackConnection!
  }

  type Mutation {
    submitFeedback(eventId: ID!, userName: String!, text: String!, rating: Int!): Feedback!
  }

  type Subscription {
    feedbackAdded(eventId: ID): Feedback!
  }
`;
