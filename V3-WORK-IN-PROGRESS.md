# V3 work in progress

This branch is incomplete and must not be merged or deployed yet. Existing tests pass, but the V3 Financial Passport redesign, full copy and solution review, route-specific social images and metadata, contact delivery validation, accessibility and visual review remain unfinished.

Enquiries are designed to use a private Vercel Blob store. There is no email delivery. A private store must be connected to the project before enquiries can be accepted. The project currently has no storage connected, and the endpoint returns an error until it is configured. Store access must be restricted to the project owner. The in-memory rate limit is only per server instance and is not suitable as production-grade abuse protection; replace it with an appropriate shared, durable rate limit before enabling delivery. No custom domain has been authorized or configured.
