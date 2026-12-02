# Colmex – Signup & Login

A small full-stack app: a user signs up (name, email, phone), sets a password, sees a personalized
welcome screen, logs out, and logs back in.

- **Frontend:** Angular 18 (standalone components, reactive forms) – `client/`
- **Backend:** ASP.NET Core Web API (.NET 8) – `server/`
- **Database:** SQLite via Entity Framework Core (`server/colmex.db`)

## Prerequisites

- [.NET 8 SDK](https://dotnet.microsoft.com/download)
- [Node.js](https://nodejs.org/) 18+ and npm
- (Optional) Angular CLI: `npm install -g @angular/cli`

## 1. Configure the JWT signing key (one time)

The API signs login tokens with a secret key. It is **not** stored in the repository; set it with
.NET user-secrets. The API will not start without it.

From the repository root, generate a random key and save it:

**PowerShell**
```powershell
$key = [Convert]::ToBase64String((1..64 | ForEach-Object { Get-Random -Maximum 256 }))
dotnet user-secrets set "Jwt:Key" $key --project server
```

**bash / macOS / Linux**
```bash
dotnet user-secrets set "Jwt:Key" "$(openssl rand -base64 64)" --project server
```

Check it was saved:
```
dotnet user-secrets list --project server
```

## 2. Run the backend

```
dotnet run --project server
```

The API listens on `http://localhost:5233`. On first run it creates the SQLite database
(`server/colmex.db`) and applies migrations automatically – no manual database setup is needed.

## 3. Run the frontend

In a second terminal:

```
cd client
npm install
npm start
```

Open http://localhost:4200. The dev server proxies `/api` calls to the backend (`client/proxy.conf.json`).

## Using the app

1. **Sign up** – go to `/signup`, enter full name, email and phone (all required), click **Next**.
2. **Set password** – enter and confirm a password (min. 8 characters), click **Sign up**.
3. **Welcome** – you see `Hello, <Full Name>!`.
4. **Log out** – returns to the login screen.
5. **Log in** – enter the same email and password to return to the welcome screen.

### Demo: successful and failed login
- **Success:** log in with the email/password you registered → welcome screen.
- **Failure:** log in with a wrong password or unknown email → "Incorrect email or password." (HTTP 401).
- **Duplicate signup:** registering the same email again (any letter case) → "An account with this email already exists." (HTTP 409).

Users are stored in SQLite, so login still works after restarting the app.
To start over with an empty database, stop the API and delete `server/colmex.db*`.

## API

| Method | Endpoint             | Body                                          | Responses                         |
|--------|----------------------|-----------------------------------------------|-----------------------------------|
| POST   | `/api/auth/register` | `{ fullName, email, phoneNumber, password }`  | 201 user · 400 invalid · 409 email taken |
| POST   | `/api/auth/login`    | `{ email, password }`                         | 200 user · 400 invalid · 401 wrong credentials |
| GET    | `/api/auth/me`       | –                                             | 200 user · 401 not logged in      |
| POST   | `/api/auth/logout`   | –                                             | 204                               |

The auth token (JWT) is returned in an HttpOnly cookie; responses never include the password hash.
## HTTP vs HTTPS

In development it runs over HTTP on localhost. In production, HTTPS is enforced
(`UseHttpsRedirection` + `UseHsts`) and the auth cookie is HTTPS-only (`Secure`).

To try HTTPS locally: `dotnet dev-certs https --trust`, then
`dotnet run --project server --launch-profile https` (https://localhost:7118).

## Security notes

Passwords are hashed with ASP.NET Core Identity's `PasswordHasher`. Emails are stored lowercase with
a unique index, so uniqueness is case-insensitive.
