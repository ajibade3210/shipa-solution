## Question
B1. Code. Use any language. Pseudocode is fine if you're just starting out.
Each shipment scan event has an event ID, a shipment ID, a status, and a time. The list may contain duplicates and may not be in time order. Write a function that returns the latest status for each shipment. Say briefly how fast it runs as the list grows very large.
Example input:
	•	e1, shipment S1, picked_up, 09:00
	•	e2, shipment S1, in_transit, 11:00
	•	e2, shipment S1, in_transit, 11:00 (duplicate)
	•	e3, shipment S2, picked_up, 10:00
	•	e4, shipment S1, delivered, 15:00

## Answer

### Code 
- check [shipment-event-scan.ts](./shipment-event-scan.ts)

### Pseudocode
```text
FUNCTION getLatestShipmentStatuses(events):

    CREATE an empty Map called latestShipments

    FOR each event in events:

        CHECK if the shipmentId exists in the Map

        IF it does not exist:
            SAVE the event in the Map

        ELSE:
            COMPARE the new event timestamp
            WITH the timestamp already in the Map

            IF the new timestamp is newer:
                REPLACE the existing event

            OTHERWISE:
                IGNORE the event

    RETURN all values in the Map
```


### Thought Process 
1. Why Map is better than sorting
For example suppose we say we have 10 million events and 100,000 unique shipments.

If we sort everything
- Sort all 10 million events by timestamp.
- Then identify the latest event for each shipment.
- Sorting takes approximately O(n log n).
- We also need additional logic to extract the latest event per shipment.

While using Map
- We process each event once.
- Compare it with the latest event stored for that shipment.
- We update only when the timestamp is newer.
- Average time complexity is O(n) and space complexity is O(k), where k is the number of unique shipments.

Using Map avoids doing unnecessary global sorting.


2. What happens if there are duplicate shipmentIds?
Multiple events sharing the same `shipmentId` are expected because a shipment goes through multiple status updates over time.

With the Map, a new event for an existing `shipmentId` only overwrites the stored event if its timestamp is **newer**. Older or out-of-order events are ignored, ensuring we keep the most up-to-date status rather than simply the last event in the array.

(By contrast, if two events share the exact same `eventId`, that represents a duplicate delivery of the same event and has no effect when timestamps match.)

3. Date Observation
One might have a time of 8 a.m. today, and another one might have a time of 9 p.m. some other day.

That's why we compare complete timestamps, not just the time portion.

For example:
- 2026-12-09 08:00
- 2026-12-10 07:00
The second timestamp is newer even though its hour is earlier.

In production, we would be normalizing timestamps, usually to UTC, before comparison.

4. Database
When we move this solution from an in-memory Map to a database, the main idea stays the same:

For every shipment, we want to maintain one record containing its latest status.
How event processing works
1. Receive an event.
2. Check whether its eventId already exists.
3. If duplicate, ignore it (or verify its payload).
4. If new, save it to ShipmentEvent.
5. Compare its timestamp with the current shipment status.
6. If newer, update ShipmentLatestStatus.
7. Commit both operations in one database transaction.

Database Edge cases and decisions to consider
- Duplicate events: Unique constraint on `eventId`
- Out-of-order events: Compare timestamps
- Same timestamp: Use `sequenceNo` as tie-breaker
- Concurrent updates: Atomic PostgreSQL upsert
- Database failure: Database transaction
- Server crash: Persistent database + safe message retries
- Invalid status transition: Validate business rules
- Invalid timestamp: Validate/parse timestamps before comparing (avoid `NaN` comparisons)

Database Important performance decisions
- Index shipmentId and eventTime for history queries.
- Use shipmentId as the primary key in the latest-status table.
- Use connection pooling.
- Consider batching and partitioning as event volume grows.
- Avoid loading millions of events into application memory.

### Overall Edge Case to Watch Out For

If two events for the same shipment have exactly the same timestamp but different statuses, our current algorithm doesn't define which event should take precedence.

We need a deterministic tie-breaking mechanism.

One approach is to introduce a sequenceNo field in the Event Model. This gives each event an ordering value, allowing us to compare events with identical timestamps and determine which one should take precedence.

We would compare timestamps first and use sequenceNo when timestamps are equal.