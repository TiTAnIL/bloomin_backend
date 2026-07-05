# Bloomin

Plant catalog backend built with Node.js, Express, MongoDB, and Socket.IO. The React frontend is served from the `public/` directory as a production build.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Copy the environment template and fill in your values:

```bash
cp .env.example .env
```

3. Configure MongoDB and auth:

- Set `MONGODB_URI`, or provide `DB_USER`, `DB_PASS`, and optionally `DB_HOST` / `DB_NAME`
- Set `SECRET1` for encrypting login tokens (required in production)

4. Start the server:

```bash
npm start
```

The server runs on port `3030` by default.

## API Routes

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/auth/signup` | No | Create account |
| POST | `/auth/login` | No | Log in |
| POST | `/auth/logout` | No | Log out |
| GET | `/plants` | No | List plants (supports query filters) |
| GET | `/plants/categories` | No | List plants by category filters |
| GET | `/plants/:plantId` | No | Get plant by ID |
| POST | `/plants` | Yes | Add plant |
| PUT | `/plants/:plantId` | Yes | Update plant |
| DELETE | `/plants/:plantId` | Yes | Delete plant |
| GET | `/user/user` | Yes | List users |
| GET | `/user/user/:id` | Yes | Get user by ID |
| PUT | `/user/user/:id` | Yes | Update user |
| DELETE | `/user/user/:id` | Admin | Delete user |

## Development

In development mode, CORS is enabled for common local frontend ports. Auth cookies use `SameSite=Lax` without `Secure`. In production, cookies use `SameSite=None; Secure`.

## Tests

```bash
npm test
```

## Security Notes

- Never commit `.env` or database credentials to source control.
- Rotate any credentials that were previously hardcoded in the repository.
- Set `SECRET1` to a strong random value before deploying to production.
