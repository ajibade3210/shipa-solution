## Question
C3. Ownership (4 to 6 lines). Tell us about a time you fixed or improved something nobody asked you to. What did you do, and what changed afterwards?

## Answer
At LinuxPOS, our fiscal tax receipt integration was functioning, but I noticed a critical security gap. The third party provider was sending webhooks directly to our system without verifying the source. Nobody asked me to fix it, but I took ownership and proactively added IP address checking to ensure incoming requests were legitimate. I also implemented strict idempotency safeguards to prevent duplicate events from corrupting the tax data. Afterwards, the system was completely secure against spoofing attacks and we achieved zero data inconsistencies.