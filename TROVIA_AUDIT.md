# TROVIA Full-Site Audit — Initial Findings

Audit branch: `trovia/full-site-audit-repairs`
Base branch: `main`
Scope: repository source review only. No production files or database records have been changed.

## Confirmed repository-level issues

### Fixed on the audit branch

- **Legacy SQL safety label:** added a clear warning to `database.sql` that it is a historical Prime Cribs schema and must not be run as a current TROVIA migration without reviewing the live database first.

- **Homepage branding asset:** removed the two references to a missing `prime cribs/trovia-logo.png` file and replaced them with the TROVIA wordmark, matching the marketplace page. The repository contains no logo image asset at present.
- **Admin visual theme:** changed the admin dashboard's olive/sage theme tokens to TROVIA's orange, ivory and charcoal palette while preserving semantic green success/status colors.

- **Admin communications authorization and login lifecycle:** updated `admin-communications.js` to use the same `is_plug_admin()` authorization function as the main admin portal. The communications panel now also listens for a successful sign-in, so opening the admin page before logging in no longer permanently prevents the panel from initializing. This change is committed only to the audit branch and has been source-verified; it still needs browser testing against the live Supabase project.

### High priority

1. **Admin communications authorization is now aligned on the audit branch.**
   - The main admin portal and communications module both use `is_plug_admin()`, which checks `admin_users`.
   - The communications module now listens for sign-in events and can initialize after the administrator logs in.
   - Browser testing against the live Supabase project is still required.

2. **Trade-In moderation is not wired into the admin dashboard.**
   - The posting page inserts into `trade_listings`.
   - The marketplace reads approved rows from `trade_listings`.
   - The main admin dashboard's data-loading list and admin action code do not reference `trade_listings`.
   - This leaves the approval/moderation path unimplemented in the checked-in admin code.

3. **Customer portal page is missing even though its live database infrastructure exists.**
   - The live schema inventory supplied on 12 December 2026 confirms `customer_profiles`, `marketplace_messages`, and `marketplace_notifications` exist.
   - `admin-communications.js` links customers to `customer-dashboard.html`, which is not present in the repository root.
   - Guest inquiries currently omit `customer_id`, so they are not linked to a signed-in customer account.

4. **Trade-In database table is absent from the supplied live schema inventory.**
   - Frontend code inserts and reads `trade_listings`.
   - The user-supplied live table/column inventory on 12 December 2026 does not include this table.
   - RLS and any separately run migrations still need inspection before creating it.

5. **Admin reports table is absent from the supplied live schema inventory.**
   - `admin.js` requests `user_reports` during dashboard refresh.
   - The user-supplied live inventory does not include `user_reports`; the dashboard's report section may therefore fail to load until the intended reports workflow is confirmed and the table/policies are implemented.

### Medium priority

6. **Homepage logo asset issue resolved on the audit branch.**
   - The missing image references were replaced with a text wordmark consistent with the marketplace header. A final brand image can be added later if the owner supplies the approved logo asset.

7. **Authentication redirect is now deployment-aware on the audit branch.**
   - `post.html` derives `AUTH_REDIRECT_URL` from the current page origin and path.
   - The final deployed TROVIA URL must still be added to the Supabase Auth redirect allow-list.

8. **Legacy property SQL does not match the current posting code.**
   - The checked-in `database.sql` defines `landlord_id` and `rent` as required.
   - Current `post.html` inserts `owner_id`, nullable `rent`, and `sale_price`.
   - The live property table may already have been migrated; do not run the legacy SQL against production.

## Scope and verification notes

- The repository was reviewed on a separate branch. The `main` branch has not been modified.
- Static source review is not equivalent to browser testing or live Supabase verification.
- Before database changes, compare all relevant live table columns, constraints, RLS policies, storage buckets, and Auth redirect settings with the application code.
- No Supabase schema changes, user-data changes, or production deployments have been performed as part of this audit.

## Additional confirmed gaps

- The public inquiry form in `marketplace.html` sends listing ID, name, phone, message and status, but does not send a signed-in `customer_id`. Consequently, inquiries submitted through this form are not linked to an authenticated customer account, even though the database column is available. The guest inquiry flow should remain intact while account linking is added safely.
- The checked-in Trade-In implementation is currently a single-listing submission and browse flow. The planned multi-item exchange workflow (select multiple owned listings, optional cash, ownership checks and reservation/locking of every offered item) is not present in the current frontend or admin workflow and needs a dedicated transactional design before launch.

## Guest inquiry permissions check

The checked-in marketplace migration grants anonymous inquiry inserts on the listing/customer/name/phone/message columns and defines `status` with a database default of `new`. The marketplace form previously sent `status` explicitly, which could fail under the narrower column-level grant. The form now omits that field and lets the database default apply.

## Visual consistency

The admin dashboard had retained an olive/sage color system while the homepage, marketplace and posting page use the orange/ivory TROVIA identity. The admin CSS theme tokens have now been aligned with the orange palette on the audit branch; semantic green success indicators remain green.

## Live Supabase schema inventory supplied by the owner (12 December 2026)

The owner supplied a live `information_schema.columns` inventory. It confirms these resources exist: `admin_users`, `customer_profiles`, `customer_notification_preferences`, `marketplace_admin_notes`, `marketplace_categories`, `marketplace_inquiries`, `marketplace_listings`, `marketplace_messages`, `marketplace_notifications`, `marketplace_transactions`, `properties`, and `provider_profiles`.

The supplied inventory does not list `trade_listings`, `user_reports`, `user_roles`, or a customer dashboard page (the last is a repository file, not a database table). This is a column inventory only: it does not establish RLS policies, grants, foreign keys, check constraints, triggers, storage bucket configuration, or Auth redirect allow-lists. Inspect those before applying database changes.

Confirmed column alignment from the supplied inventory:
- `marketplace_messages` includes the columns used by the admin communications module.
- `marketplace_notifications` includes the columns used by the admin communications module.
- `marketplace_admin_notes` includes the columns used by the admin dashboard.
- `properties` includes `owner_id`, `photo_urls`, and `sale_price` used by the current posting form.
- `marketplace_inquiries.customer_id` exists and is nullable, allowing both guest and registered-customer inquiries.
