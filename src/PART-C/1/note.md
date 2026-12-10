## Question
C1- Drivers' phones send events such as "picked up" and "delivered", but they often have no network. Events can arrive late, arrive twice, or arrive out of order. How would you design the backend that receives them so the customer tracking page stays correct? Say what can fail and how you would handle it.

## Answer
1. Main Idea Flow: Separate receiving an event from updating the shipment's status, so the order events arrive in never breaks the real status.
2. Save Offline on the Phone: Save every driver action locally on the phone (e.g. SQLite) with a unique eventId, shipmentId, status, sequenceNumber, time, and proof (GPS/photo), then sync when back online.
3. Check & Save Safely: When events reach the backend, verify the driver is assigned to that shipment and save the raw event first before telling the phone "received."
4. Ignore Duplicates: Put a unique rule on eventId in the database so if the same event is sent twice, the second one is safely ignored.
5. Handle Times Carefully: Save both the phone's time (for when it happened) and the server's time (for when it arrived), since a phone's clock can be wrong.
6. Process in the Background: Put saved events into a queue grouped by shipmentId so background workers can update each shipment's status safely.
7. Fix Out-of-Order Events: Use sequenceNumber and simple status rules (e.g. picked_up before delivered) so an older late event never overwrites a newer status.
8. Missing Events: If delivered arrives before picked_up, wait briefly and ask the phone to re-sync; if it has valid proof of delivery, show it as delivered and fill in the missing step later.
9. Two Tables: Keep one table for the full event history and another table for each shipment's latest status, updating them together in one database transaction.
10. Customer Tracking Page: Read from the latest-status table so the page is fast, and push live updates to the customer (using WebSockets/SSE, with regular polling as backup).
11. What Can Fail: If the database is down, don't reply "received" so the phone retries later; if a worker crashes, retry and move repeated failures to a dead-letter queue for review.
12. Keep It Simple: Using an event history table, a latest-status table, and background workers gives us full history and reliability without overcomplicating the system.
