import Reporting from './reporting.md'
import Identity from './identity.md'
import Evaluation from './evaluation.md'

// To publish, add a Markdown file here, import it above, and add an entry below.
// The URL is generated from the slug. Keep published slugs stable.
export const studies = [
  {
    slug: 'counting-index-trackers',
    topic: 'Business intelligence',
    title: 'Does the S&P 500 have 12 trackers or four?',
    summary: 'An audit of the ETF Tracker Atlas shows how a dashboard can count every row correctly and still answer the wrong question.',
    Article: Reporting,
  },
  {
    slug: 'when-a-ticker-changes',
    topic: 'Data engineering',
    title: 'When a ticker changes, where does the history go?',
    summary: 'A data model for keeping one continuous fund history when SPLG becomes SPYM, without counting the same assets twice.',
    Article: Identity,
  },
  {
    slug: 'testing-an-etf-assistant',
    topic: 'AI evaluation',
    title: 'Can an AI assistant tell a missing fee from a zero fee?',
    summary: 'A proposed test for an ETF assistant that must handle missing values, ambiguous questions and ties.',
    Article: Evaluation,
  },
]
