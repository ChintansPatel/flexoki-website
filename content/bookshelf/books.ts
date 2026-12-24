export const categories = ['Behavioral Econ', 'Biography', 'Finance', 'Business'] as const

export interface Book {
  category: (typeof categories)[number]
  title: string
  favorite?: boolean
}

export const books: Book[] = [
  {
    title: 'The Story of My Experiments with Truth: An Autobiography: Mahatma Gandhi',
    category: 'Biography',
  },
  {
    title: 'Misbehaving: The Making of Behavioral Economics: Richard H. Thaler',
    category: 'Behavioral Econ',
  },
  {
    title: 'Nudge: Improving Decisions About Health, Wealth, and Happiness: Richard H. Thaler and Cass R. Sunstein',
    category: 'Behavioral Econ',
  },
  {
    title: 'Atomic Habits: An Easy & Proven Way to Build Good Habits & Break Bad Ones: James Clear',
    category: 'Behavioral Econ',
  },
  {
    title: "Good to Great: Why Some Companies Make the Leap... and Others Don't: Jim Collins",
    category: 'Business',
  },
  {
    category: 'Finance',
    title: 'I Will Teach You to Be Rich: Ramit Sethi',
  },
  {
    category: 'Finance',
    title: 'The Psychology of Money: Morgan Housel',
  },
]
