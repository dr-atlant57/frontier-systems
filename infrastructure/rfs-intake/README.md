# RFS inquiry registration — 2026-12-21
The direct submission controls on Contact, Enterprise AI and Ideas on Demand call two paths with the same UUID: a restricted RFS inquiry register (Supabase Edge Function) and the existing FormSubmit email notification. A successful registry response means the record is committed, not that email was received. If only FormSubmit accepts the notification, the client says so; if neither path confirms, the reference and full submitted text remain available for explicit copy/email/WhatsApp recovery. Direct user-initiated WhatsApp or plain email messages outside the direct form are not automatically registered.

## Infrastructure
- Isolated project RFS Leads: https://supabase.com/dashboard/project/kfpnbbbpietftmoasomx/editor
- Public write-only endpoint: `/functions/v1/rfs-intake`. The publishable project key is not user authentication; exact origin checking, structured validation, payload limit, honeypot, and transactional rate limits are abuse controls, not proof of identity.
- `schema.sql` is the reproducible deployed schema. `index.ts` mirrors the deployed Edge Function. The server uses Supabase-provided secrets only in its execution environment and never sends them to the browser. Do not commit secrets, credentials, or live inquiry data.
- RLS enabled, no client policies by design; anon/authenticated table privileges and RPC execution explicitly revoked. Service role only for RPC. Database dashboard access follows the project organization's permissions.
- One UUID is one record. Identical replay acknowledges the original, conflicting replay returns 409. Rate limits: 300 new registrations per rolling day, 8 per contact per hour; failures leave the pre-existing notification and manual alternatives available. Free-plan availability/quotas and abusive traffic can affect reliability; do not promise zero loss.
- Only necessary contact and inquiry details are collected; site notice discloses restricted registry and notification provider before the existing consent box. The `review_after` value is 180 days after receipt, a review reminder, not automatic deletion. RFS must approve a formal data-retention/deletion procedure before any automatic purging; active work should not be removed accidentally.

## Operations
- Review new rows through the authenticated project table editor. Set status to in_review/contacted/closed as appropriate, and mail_status only after actual mailbox matching. QA synthetic rows are tagged qa. No public read interface.
- Match mail by request_id; never contact a synthetic QA record. A direct email/WhatsApp follow-up with the same reference is reconciled to one inquiry. The notification attempt is not mailbox receipt.
- Production deployment requires passing candidate audit/browser QA and real registry verification; inspect actual row counts and reject unauthorized direct access. Browser tests intercept both external transports and transmit no synthetic test to the live services.
- FormSubmit archive API key was requested with owner approval and delivered to the corporate mailbox. The retrieval attempt timed out; do not imply archive reconciliation was completed.
