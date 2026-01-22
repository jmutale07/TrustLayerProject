export interface Event {
  id: string;
  name: string;
  date: string;
}

export interface Feedback {
  id: string;
  eventId: string;
  userName: string;
  text: string;
  rating: number;
  createdAt: string;
}

export const events: Event[] = [
  { id: '1', name: 'Tech Conference 2024', date: '2024-03-15' },
  { id: '2', name: 'Product Launch Event', date: '2024-04-20' },
  { id: '3', name: 'Annual Team Retreat', date: '2024-05-10' },
  { id: '4', name: 'Developer Workshop', date: '2024-06-01' },
  { id: '5', name: 'Customer Summit', date: '2024-07-15' },
];

export const feedbackList: Feedback[] = [
  {
    id: '1',
    eventId: '1',
    userName: 'Alice Johnson',
    text: 'Great speakers and well-organized sessions!',
    rating: 5,
    createdAt: '2024-03-15T10:30:00Z',
  },
  {
    id: '2',
    eventId: '1',
    userName: 'Bob Smith',
    text: 'Good content but the venue was a bit crowded.',
    rating: 4,
    createdAt: '2024-03-15T11:45:00Z',
  },
  {
    id: '3',
    eventId: '2',
    userName: 'Carol White',
    text: 'The product demo was impressive!',
    rating: 5,
    createdAt: '2024-04-20T14:00:00Z',
  },
  {
    id: '4',
    eventId: '2',
    userName: 'David Brown',
    text: 'Would have liked more Q&A time.',
    rating: 3,
    createdAt: '2024-04-20T15:30:00Z',
  },
  {
    id: '5',
    eventId: '3',
    userName: 'Eva Martinez',
    text: 'Amazing team-building activities!',
    rating: 5,
    createdAt: '2024-05-10T09:00:00Z',
  },
];

let feedbackIdCounter = feedbackList.length;

export function addFeedback(eventId: string, userName: string, text: string, rating: number): Feedback {
  feedbackIdCounter++;
  const newFeedback: Feedback = {
    id: String(feedbackIdCounter),
    eventId,
    userName,
    text,
    rating,
    createdAt: new Date().toISOString(),
  };
  feedbackList.push(newFeedback);
  return newFeedback;
}

export function getEventById(id: string): Event | undefined {
  return events.find(e => e.id === id);
}
