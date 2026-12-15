Imagine a Monday meeting where Sales reports $1.2 million in March revenue and Finance reports $950,000. Someone asks the BI team to fix the dashboard before the next meeting. What should they change?

## Follow one order

Start with a $250,000 order signed on March 28 for a service that begins in April. Sales counts it toward March bookings. In this example, Finance recognizes revenue as the service is delivered, so the order contributes nothing to March revenue.

That single order explains the gap in this simplified example. It also exposes a problem that refreshing the data will never fix. Both dashboards call their number “revenue.”

## Decide who owns each definition

For a pipeline review, the sales leader needs to know what the team closed. For the financial close, the controller needs to know what the business earned. I would keep both measures and give each a precise name.

- **Bookings** count signed commitments by contract date. Sales operations owns the rules for amendments and cancellations.
- **Recognized revenue** follows the accounting schedule for each reporting period. Finance owns the recognition rules.
- **BI** owns the implementation, including a way to trace each total back to its source records.

Keeping two measures creates a maintenance cost. I’d accept that cost because forcing one number into both meetings would hide either future commitments or current performance.

## Test the model before changing the report

Suppose the order has five monthly recognition entries of $50,000 each. Joining those rows directly to the signed order and summing the order amount would turn one $250,000 booking into $1.25 million.

I would aggregate bookings and recognized revenue separately before comparing them. A regression test should confirm that adding a sixth schedule row cannot change the original booking. A second test should flag any schedule whose total no longer reconciles to the contract amount under the assumptions above.

## Bring the decision back to the meeting

The next time the totals differ, can the meeting owner explain the difference without calling an analyst? I would track how many discrepancies still need manual investigation and how long they take to resolve. Those measures tell the BI team where the definitions or the data still need work.
