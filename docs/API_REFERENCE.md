# API Documentation

## Auth Endpoints
### `POST /api/auth/login`
- **Body**: `{ "email": "admin@test.com", "password": "password" }`
- **Description**: Verifies hashed passwords and returns a signed JSON Web Token (Expiration: 1d).

## Post Endpoints
### `POST /api/posts/`
- **Headers**: `Authorization: Bearer <token>`
- **Description**: Creates a new Post initialized as `DRAFT`. Validated via strict Zod object typing.

### `GET /api/posts/slug/:slug`
- **Description**: Retrieves a rigorously validated Post where `status='PUBLISHED'`. Increments page view triggers atomically.

### `PUT /api/posts/:id/publish`
- **Headers**: `Authorization: Bearer <token>`
- **Description**: Fully atomic PostgreSQL transaction modifying state from `DRAFT` to `PUBLISHED` and generating an `AuditLog` stamp.

### `GET /api/posts/:id/internal-suggestions`
- **Description**: Queries database utilizing tag similarity/metadata overlap to serve recommendation engines for deeper page linking and reduced bounce rate.

### `GET /api/posts/popular`
- **Description**: Ranked query pulling the top trending entities by indexing `viewsCount`.

### `GET /api/posts/search`
- **Query Params**: `?q=searchterm`
- **Description**: Evaluates search terms against post schema (titles and content). Extensible to PostgreSQL GIN indexes for Full-Text Search.
