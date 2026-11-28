# V3 work in progress

This branch is incomplete and must not be merged or deployed yet. Existing tests pass, but the V3 Financial Passport redesign, full copy and solution review, route-specific social images and metadata, contact delivery validation, accessibility and visual review remain unfinished.

Enquiries are designed to use a private Vercel Blob store. There is no email delivery. The private `cred-vidhya-enquiries` store is connected to the Vercel project in production, preview and development. The draft code is not deployed; a successful save and authorized retrieval test is still required before release. Store access must be restricted to the project owner. The in-memory rate limit is only per server instance and is not suitable as production-grade abuse protection; replace it with an appropriate shared, durable rate limit before enabling delivery. No custom domain has been authorized or configured.
