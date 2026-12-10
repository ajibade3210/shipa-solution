## Question
C2. Debugging (6 to 8 lines). A consumer reading from a Kafka topic (or any queue) falls further behind every hour. List the possible causes and how you would find out which one it is.

## Answer
I'd start by checking consumer lag, producer rate, and processing latency to see if traffic spiked or the consumer slowed down, then narrow down the cause:
1. Increased message volume: Compare the producer's incoming message rate against the consumer's throughput.
2. Slow processing: Measure per-message processing time to spot slow business logic or external API calls.
3. Database bottleneck: Check query latency, missing indexes, locks, and connection pool exhaustion.
4. Repeated failures: Check application logs, retry counts, and dead-letter queue metrics for failing messages.
5. Insufficient consumers: Compare active consumer instances against available Kafka partitions.
6. Infrastructure constraints: Inspect CPU, memory/GC pressure, and network metrics on the consumer nodes.
7. Frequent rebalancing: Check consumer group logs and rebalance frequency for unstable consumers or long poll intervals.