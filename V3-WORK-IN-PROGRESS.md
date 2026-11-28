# V3 work in progress

This branch is incomplete and must not be merged or deployed yet. Existing tests pass, but the V3 Financial Passport redesign, full copy and solution review, route-specific social images and metadata, contact delivery validation, accessibility and visual review remain unfinished.

Enquiries use Resend. Configure `RESEND_API_KEY`, `LEAD_RECIPIENT_EMAIL`, and `LEAD_FROM_EMAIL` server-side with an authorized recipient and a verified sender domain. Do not commit credentials. A successful test delivery to an authorized recipient is still required. The in-memory rate limit is only per server instance and is not suitable as production-grade abuse protection; replace it with an appropriate shared, durable rate limit before enabling delivery. No custom domain has been authorized or configured.
