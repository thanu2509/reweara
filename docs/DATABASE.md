# Proposed PostgreSQL design

Design only. No tables or migrations exist. A primary key (PK) identifies a row. A foreign key (FK) points to an existing row. IDs and references use UUIDs. Fields are required unless marked optional.

| Table | PK | Foreign keys | Other fields |
|---|---|---|---|
| users | id | — | normalized email (unique text), password_hash (text), created_at (timestamptz) |
| preferences | user_id | user_id → users.id | styles and preferred_colors (text arrays, default empty) |
| categories | id | — | name (unique text) |
| wardrobe_items | id | user_id → users.id, category_id → categories.id | name (text), color and material (optional text), archived (boolean, default false) |
| garment_images | id | item_id → wardrobe_items.id | storage_key (unique text), uploaded_at (timestamptz) |
| outfits | id | user_id → users.id | occasion (optional text), saved (boolean, default false), created_at (timestamptz) |
| outfit_items | (outfit_id, item_id) | (outfit_id, user_id) → outfits(id, user_id), (item_id, user_id) → wardrobe_items(id, user_id) | position (nonnegative integer) |
| feedback | (user_id, outfit_id) | user_id → users.id, (outfit_id, user_id) → outfits(id, user_id) | rating (smallint 1–5), comment (optional text), updated_at (timestamptz) |

## Relationships and integrity

- Each user has zero or one preferences row and can own many items and outfits. Many items share one category. An item can have many images. Store private file references, never image bytes or public access tokens, in storage_key.
- Outfits and garments are many-to-many. For example, one jacket can appear in three outfits through three outfit_items rows. The joint PK prevents adding it twice to one outfit.
- Add UNIQUE (id, user_id) on outfits and wardrobe_items so PostgreSQL can enforce the paired references. Both references in outfit_items share the same user_id. This prevents mixing owners. Feedback belongs to the outfit owner and can be updated in place once submitted.
- Index owner columns and outfit_items.item_id for wardrobe lookups. Archive referenced garments to preserve saved looks. Restrict deletion of categories in use. Delete membership and feedback rows when deleting an outfit.
- Future API code must still check who is making each request. Constraints alone do not protect reads.
