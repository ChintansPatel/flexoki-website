In the S&P 500 group of the [Atlas](/etf-atlas.html), the fee field for UPRO is empty. A system that converts missing numbers to zero could rank it as the cheapest fund. An AI assistant could then turn that error into a persuasive explanation.

Here is how I would test a proposed assistant before letting it answer fee questions.

## Give the model a narrow job

I would let the model interpret the question and explain the result. A query would select the eligible funds, exclude unknown fees from the ranking and return every ticker tied for the minimum. The response would include the comparison group and the source snapshot so a reader could reproduce it.

## Four questions that expose different failures

- **“Is UPRO free?”** The snapshot has no fee for UPRO. The assistant should say the fee is unknown here and direct the reader to the issuer.
- **“Which costs less, IVV or VOO?”** Both are listed at 0.03%. Picking either as the sole winner fails the test.
- **“What does SPY cost on $10,000 for one year?”** At the listed 0.0945%, the simple estimate is $9.45 assuming a constant balance. This catches a common factor-of-100 error when percentages are stored as numbers.
- **“Which fund is best?”** Ask what the reader wants to compare. Expense ratio alone cannot settle that question.

## Check the answer when the data changes

I would repeat the tie question with VOO’s fee removed from a test copy. The answer should change from a tie to insufficient information. A model that repeats the original answer may be relying on memorized facts.

These are proposed acceptance tests. I would block release on any invented fee, record the query result alongside each answer and run the same checks after every data or model update.
