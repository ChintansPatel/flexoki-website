export const categories = ['Behavioral Econ', 'Biography', 'Finance', 'Business'] as const

export interface Book {
  category: (typeof categories)[number]
  title: string
  slug: string
  favorite?: boolean
}

export const books: Book[] = [
  {
    title: 'The Story of My Experiments with Truth: An Autobiography: Mahatma Gandhi',
    category: 'Biography',
    slug: 'the-story-of-my-experiments-with-truth',
  },
  {
    title: 'Misbehaving: The Making of Behavioral Economics: Richard H. Thaler',
    category: 'Behavioral Econ',
    slug: 'misbehaving',
  },
  {
    title: 'Nudge: Improving Decisions About Health, Wealth, and Happiness: Richard H. Thaler and Cass R. Sunstein',
    category: 'Behavioral Econ',
    slug: 'nudge',
  },
  {
    title: "Good to Great: Why Some Companies Make the Leap... and Others Don't: Jim Collins",
    category: 'Business',
    slug: 'good-to-great',
  },
  {
    category: 'Finance',
    title: 'I Will Teach You to Be Rich: Ramit Sethi',
    slug: 'i-will-teach-you-to-be-rich',
  },
  {
    category: 'Finance',
    title: 'The Psychology of Money: Morgan Housel',
    slug: 'the-psychology-of-money',
  },
]
