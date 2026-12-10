## Question

B2. Think it through (5 to 8 lines). A driver's app shows a parcel as "delivered", but the customer says they never received it. List what you would check, in order, and who you would tell and when.

## Answer

1. Verify the shipment and logs: Check the tracking ID, delivery status, timestamp, recipient address, and event/code logs for incomplete flows or sync errors.
2. Check proof of delivery (POD): Review the recipient's signature, photo, delivery notes, and compare the driver's GPS coordinates and timestamp against the customer's actual address.
3. Contact the driver or supervisor: Armed with the POD and GPS data, ask where the parcel was left, who received it, and if there were any delivery issues.
4. Contact the customer: Confirm their address, check if a neighbor or household member received it, and let them know we are actively investigating.
5. Escalate to operations: If evidence does not confirm a valid delivery, immediately notify operations/support and flag the shipment as disputed.
6. Update the customer with the outcome: Share the investigation findings promptly and initiate redelivery or a claims/refund process if the parcel is confirmed missing.
7. Review code and system design: Analyze the delivery-confirmation pipeline afterward to address root causes such as race conditions, offline sync bugs, or missing POD validation.
