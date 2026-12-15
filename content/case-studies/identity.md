The [Atlas](/etf-atlas.html) lists SPYM with a note that it traded as SPLG until October 31, 2025. Imagine joining a year of daily prices to a list of current tickers. A join on SPYM alone would quietly discard the earlier observations.

## Separate the fund from its name

I would give the fund one permanent identifier and store ticker changes in a separate table. Each row would hold the listing venue, symbol, fund identifier, first valid date and first date the symbol was no longer valid. The last field stays empty for an active symbol.

A price belongs to the row whose symbol and venue match and whose date range contains the trading day. I would confirm the effective date against the issuer’s notice before loading the mapping. A note in a dashboard is a useful lead, but it leaves room for ambiguity about the last day of trading under the old symbol.

## Make errors visible

A useful test fixture has three records. The amounts below are illustrative.

- On the last day under SPLG, the fund has $100 million in assets.
- On the first day under SPYM, it has $102 million.
- A second feed repeats the $102 million observation for the same day.

The result should be one fund, two daily observations and a $2 million increase in assets. Summing the second day’s records would report $204 million. Summing both days would also be wrong because assets are a snapshot.

I would flag duplicate fund and date pairs before publishing. If the two feeds disagree, the report should show a reconciliation issue until someone can explain the difference. That costs time on release day, but it keeps a feed correction from appearing as a business event.
