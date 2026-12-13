# TROVIA image storage standard

## Canonical bucket

All user-uploaded images for properties, Buy & Sell, Services, Hire, Taskers, and Trade-In must use exactly one Supabase Storage bucket:

- Bucket ID: `property-photos`
- Public reads: enabled (listing images are public marketplace content)
- Maximum file size: 5 MiB per image
- Allowed MIME types: `image/jpeg`, `image/png`, `image/webp`

Do not create category-specific buckets or use alternate spellings such as `property- photos`, `marketplace-photos`, `Property-photos`, or `Property Photos`.

## Object path and permissions

Every upload must use this object path format:

```
<authenticated-user-uuid>/<unique-file-name>.<extension>
```

Storage policies enforce:
- Public read access only for objects in `property-photos`.
- Authenticated users may upload, update, and delete only objects whose first folder is their own auth user UUID.
- No user may write into another user's folder.

## Frontend integration

- `post.html` is the only upload implementation used for Property, Marketplace, and Trade-In submissions. Keep its `TROVIA_MEDIA` configuration authoritative for upload bucket, count, size, and MIME validation.
- `marketplace.html` must resolve stored object paths against `MEDIA_STORAGE_BUCKET`, which must remain `property-photos`.
- `script.js` must keep `PROPERTY_STORAGE_BUCKET` set to `property-photos`.
- Store the returned public URL in the existing listing photo columns. Do not rename or recreate listing tables or photo columns just to change storage.

## Deployment and maintenance

The storage policies and bucket configuration are managed through the Supabase migration `standardize_trovia_image_storage`. The legacy bucket `property- photos` was confirmed empty and made private; it is retained rather than force-deleted through SQL. Do not use it.

Before changing image storage:
1. Check this document and the migration history.
2. Check whether objects exist in the target bucket.
3. Preserve existing object paths and listing photo URLs.
4. Test upload, public display, and owner-only deletion with a normal authenticated account.
5. Never delete a bucket or its objects as a shortcut for fixing an upload problem.
