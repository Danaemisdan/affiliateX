
# Deployment Guide: AffiliateX

This project is a Next.js application using **NextAuth.js** for authentication and **Prisma** with **LibSQL (Turso)** for the database.

## 1. Prerequisites

- [Node.js](https://nodejs.org/) installed.
- [GitHub Account](https://github.com/).
- [Vercel Account](https://vercel.com/).
- [Turso Account](https://turso.tech/) (for the production database).

---

## 2. GitHub Setup

Since you have the code locally, push it to a new GitHub repository:

1.  **Create a new repository** on GitHub (e.g., `affiliate-x`).
2.  **Run these commands** in your terminal root (`web-app` folder):

```bash
git remote add origin https://github.com/YOUR_USERNAME/affiliate-x.git
git branch -M main
git push -u origin main
```

*(Note: The agent has already initialized git and committed the files locally. You just need to link the remote and push.)*

---

## 3. Database Setup (Turso)

This project uses `@prisma/adapter-libsql`, which requires a LibSQL-compatible database like **Turso**.

1.  **Install Turso CLI**:
    ```bash
    brew install tursodatabase/tap/turso
    turso auth signup # or login
    ```

2.  **Create a Database**:
    ```bash
    turso db create affiliate-x-db
    ```

3.  **Get Connection Details**:
    *   **Database URL**: `turso db show affiliate-x-db --url`
        *   Format: `libsql://affiliate-x-db-yourname.turso.io`
    *   **Auth Token**: `turso db tokens create affiliate-x-db`

4.  **Update Config**:
    *   Keep these values safe. You will need them for Vercel environment variables.

---

## 4. Vercel Deployment

1.  **Go to Vercel Dashboard** -> **Add New** -> **Project**.
2.  **Import** your `affiliate-x` repository from GitHub.
3.  **Configure Project**:
    *   **Framework Preset**: Next.js
    *   **Root Directory**: `web-app` (if that's where `package.json` is). If your repo *is* the `web-app` folder, leave it as root.

4.  **Environment Variables**:
    Add the following variables in the Vercel UI:

    | Variable | Value |
    | :--- | :--- |
    | `DATABASE_URL` | `libsql://<your-db-url>?authToken=<your-auth-token>` |
    | `AUTH_SECRET` | Generate one: `openssl rand -base64 32` |
    | `AUTH_URL` | `https://your-project-name.vercel.app` (Production URL) |

    *Note: For `DATABASE_URL`, combine the URL and Token: `libsql://...?authToken=...`*

5.  **Build & Deploy**:
    *   Click **Deploy**.
    *   Vercel will build the app.

---

## 5. Post-Deployment Setup (Database Seeding)

Once deployed, your production database is empty. You need to push the schema and seed the initial data (Admin/Affiliate/Advertiser accounts).

1.  **Push Schema**:
    Locally, run this command using your **Production** Turso URL:
    ```bash
    export DATABASE_URL="libsql://<your-db-url>?authToken=<your-auth-token>"
    npx prisma db push
    ```

2.  **Seed Data**:
    ```bash
    npx prisma db seed
    ```

3.  **Verification**:
    Visit your Vercel URL and log in with the seed credentials:
    *   **Admin**: `admin@affiliatex.com` / `admin123`
    *   **Affiliate**: `affiliate@gmail.com` / `affiliate123`

---

## Troubleshooting

- **Build Failures**: Check the Vercel logs. Common issues are missing environment variables.
- **Database Errors**: Ensure the `authToken` is correct in the `DATABASE_URL`.
- **Auth Errors**: Verify `AUTH_SECRET` and `AUTH_URL` are set correctly.
