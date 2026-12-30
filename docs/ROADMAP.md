# Roadmap

1. Foundation — build both applications and verify connectivity.
2. Persistence — review ownership and deletion rules, then test SQLAlchemy models and reversible Alembic migrations on disposable PostgreSQL.
3. Accounts and preferences — test sign-in and isolation with two users.
4. Wardrobe — validate manual garment management before adding private uploads.
5. Recognition — measure attribute accuracy on consented examples and support corrections.
6. Recommendations — start with transparent matching rules, then add saving and feedback. Measure outfit selection time.

## Later exploration

Consider batch scanning, Pinterest inspiration matching, trends, multi-day planning, analytics and fit guidance. Evaluate Scikit-learn, PyTorch, OpenCV and CLIP against a baseline. Explore LangChain, retrieval-augmented generation and pgvector for a conversational stylist only after private data access is tested.
