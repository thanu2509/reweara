# Software requirements specification

Reweara aims to reduce the time students and professionals spend choosing outfits by helping them reuse clothes they own.

## Foundation acceptance criteria

1. GET /health returns HTTP 200 with JSON `{"status":"ok"}` without credentials or a database.
2. Loading / shows Backend reachable for a successful check. An unavailable API leaves the page usable and displays Backend unreachable. The request has a three-second timeout.
3. An unexpected status or JSON payload must not report success. Check again makes a fresh request.

## Planned version 1

- Register, sign in and sign out. Each user can access only their own wardrobe, preferences and outfits.
- Save and edit preferred styles and colors across sessions.
- Add, list, edit and archive garments. Attach images privately with file size and type validation.
- Suggest categories and garment attributes from photos and allow manual correction.
- Recommend combinations based on preferences and active owned items. Explain when there are too few items.
- Save and revisit combinations, then rate them or revise feedback.

Before release, test account isolation, keyboard access and mobile layouts. Compare time to choose an outfit with and without recommendations in a user study. No improvement has been measured yet.
