# Grocery MERN local setup and fixes

## What was fixed
- Corrected all React imports that used `context/appContext` to the actual case-sensitive path `context/AppContext` (8 files). This fixes the Linux/WSL module resolution error that can leave the page blank.
- Added an idempotent MongoDB product seeder with 8 sample grocery products and existing backend upload image filenames.
- Added `npm run seed`, `npm start`, and corrected the backend `dev` command.
- Added `.env.example` templates. Your original `.env` files are intentionally not included in this archive.

## 1. Restore environment files
From the project root:

```bash
cp backend/.env.example backend/.env
cp client/.env.example client/.env
```

Edit `backend/.env` and set a strong `JWT_SECRET`, seller email/password, and your MongoDB URI. If MongoDB is already running locally on port 27017, use:

```env
MONGO_URI=mongodb://127.0.0.1:27017/grocery-mern-app
```

Do not commit `.env` files to GitHub.

## 2. Install dependencies

```bash
cd backend && npm install
cd ../client && npm install
```

## 3. Start MongoDB

If your existing `grocery-mongodb` Docker container is still running, keep using it. Otherwise:

```bash
docker run -d --name grocery-mongodb -p 27017:27017 -v grocery-mongo-data:/data/db mongo:8.0
```

If Docker reports that the container name already exists, run `docker start grocery-mongodb` instead.

## 4. Seed sample product data

```bash
cd backend
npm run seed
```

The seed script upserts by product name, so rerunning it updates these sample records rather than creating duplicates.

## 5. Run the application

Terminal 1:

```bash
cd backend
npm run dev
```

Terminal 2:

```bash
cd client
npm run dev
```

Open http://localhost:5173.

## Validation
The client production build was verified successfully with Vite after the import fixes. The database seed itself must be run against your local MongoDB instance using your own `.env` settings.
