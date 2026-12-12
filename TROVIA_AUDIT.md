# TROVIA Full-Site Audit — Initial Findings

Audit branch: `trovia/full-site-audit-repairs`
Base branch: `main`
Scope: repository source review only. No production files or database records have been changed.

## Confirmed repository-level issues

### Fixed on the audit branch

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

3. **Customer communications depend on resources not present in the checked-in repository schema.**
   - `admin-communications.js` references `customer_profiles`, `marketplace_messages`, and `marketplace_notifications`.
   - The checked-in marketplace migration does not create these tables.
   - It links customers to `customer-dashboard.html`, which is not present in the repository root.
   - The live Supabase schema must be checked before changing or creating database objects; the checked-in SQL may not represent the latest live schema.

4. **Trade-In database migration is absent from the checked-in SQL.**
   - Frontend code inserts and reads `trade_listings`.
   - Neither checked-in SQL file defines that table or its RLS policies.
   - Verify the live database and any separately run migrations before deciding whether a migration is actually missing.

### Medium priority

5. **Homepage logo path does not resolve against the repository root listing.**
   - `index.html` references `prime cribs/trovia-logo.png` in two places.
   - No matching `prime cribs` directory appears in the root listing.
   - Replace the reference only after identifying the actual intended logo asset.

6. **Authentication redirect still points to the former GitHub Pages URL.**
   - `post.html` sets `AUTH_REDIRECT_URL` to `https://primespaces.github.io/prime-cribs/post.html`.
   - Update this only after confirming the final GitHub Pages URL and Supabase Auth redirect allow-list.

7. **Legacy property SQL does not match the current posting code.**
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
