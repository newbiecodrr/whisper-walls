// === PHASE 2: Mock confession data ===
// No backend, so this array seeds our wall with realistic content.
// Each confession has: id, text, mood, reaction counts, timestamp.
// In a real app this would come from an API. Here it's just an array.

export const MOOD_OPTIONS = [
  { id: 'confession', label: 'CONFESSION', icon: '🔗' },
  { id: 'rant', label: 'RANT', icon: '🔄' },
  { id: 'hot-take', label: 'HOT TAKE', icon: '⚡' },
  { id: 'secret', label: 'SECRET', icon: '👁' },
]

const mockConfessions = [
  {
    id: 'mock-1',
    text: "Took credit for the deck Maya actually built. She knows. We both pretend.",
    mood: 'confession',
    reactions: { eyes: 12, fire: 3, cry: 1, skull: 0 },
    timestamp: Date.now() - 2 * 60 * 60 * 1000,
  },
  {
    id: 'mock-2',
    text: "Whoever keeps stealing the oat milk from the third shelf — i see you.",
    mood: 'rant',
    reactions: { eyes: 12, fire: 5, cry: 0, skull: 2 },
    timestamp: Date.now() - 3 * 60 * 60 * 1000,
  },
  {
    id: 'mock-3',
    text: "Our 'culture' is just three loud people and a Slack channel.",
    mood: 'hot-take',
    reactions: { eyes: 12, fire: 7, cry: 0, skull: 3 },
    timestamp: Date.now() - 4 * 60 * 60 * 1000,
  },
  {
    id: 'mock-4',
    text: "I've been quietly applying for six months. I leave in two weeks.",
    mood: 'secret',
    reactions: { eyes: 12, fire: 9, cry: 0, skull: 4 },
    timestamp: Date.now() - 5 * 60 * 60 * 1000,
  },
  {
    id: 'mock-5',
    text: "The new intern is better at my job than I am and I think everyone knows it. I stay late now just so it looks like I'm working harder.",
    mood: 'confession',
    reactions: { eyes: 24, fire: 11, cry: 8, skull: 2 },
    timestamp: Date.now() - 6 * 60 * 60 * 1000,
  },
  {
    id: 'mock-6',
    text: "I eat lunch in my car every day because the break room conversations make me want to scream.",
    mood: 'rant',
    reactions: { eyes: 18, fire: 4, cry: 6, skull: 1 },
    timestamp: Date.now() - 8 * 60 * 60 * 1000,
  },
  {
    id: 'mock-7',
    text: "Half the team is on LinkedIn updating their profiles. Nobody is saying it but everyone is thinking it.",
    mood: 'hot-take',
    reactions: { eyes: 31, fire: 15, cry: 2, skull: 7 },
    timestamp: Date.now() - 10 * 60 * 60 * 1000,
  },
  {
    id: 'mock-8',
    text: "I wrote the anonymous feedback that got the manager moved. I feel guilty but also... relief.",
    mood: 'secret',
    reactions: { eyes: 45, fire: 22, cry: 3, skull: 5 },
    timestamp: Date.now() - 12 * 60 * 60 * 1000,
  },
  {
    id: 'mock-9',
    text: "The 'all-hands' meetings are basically group therapy for the CEO.",
    mood: 'hot-take',
    reactions: { eyes: 50, fire: 34, cry: 12, skull: 22 },
    timestamp: Date.now() - 14 * 60 * 60 * 1000,
  },
  {
    id: 'mock-10',
    text: "I accidentally saw the payroll spreadsheet. The gender pay gap here is sickening. I'm anonymously leaking it next week.",
    mood: 'secret',
    reactions: { eyes: 89, fire: 104, cry: 2, skull: 45 },
    timestamp: Date.now() - 16 * 60 * 60 * 1000,
  },
  {
    id: 'mock-11',
    text: "We spent 3 months rebuilding a feature no user ever asked for, just because product 'felt' it was right.",
    mood: 'rant',
    reactions: { eyes: 14, fire: 2, cry: 40, skull: 12 },
    timestamp: Date.now() - 18 * 60 * 60 * 1000,
  },
  {
    id: 'mock-12',
    text: "I use ChatGPT for 90% of my code reviews. The seniors think I'm highly detail-oriented.",
    mood: 'confession',
    reactions: { eyes: 41, fire: 18, cry: 5, skull: 29 },
    timestamp: Date.now() - 20 * 60 * 60 * 1000,
  },
  {
    id: 'mock-13',
    text: "I deleted the production database last year and blamed it on an AWS outage. Nobody ever found out.",
    mood: 'secret',
    reactions: { eyes: 120, fire: 5, cry: 34, skull: 88 },
    timestamp: Date.now() - 22 * 60 * 60 * 1000,
  },
]

export default mockConfessions
