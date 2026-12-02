# DirectMarket

## Run locally

Start the backend from a terminal:

```powershell
cd backend
npm install
```

Create `backend/.env` and set your MongoDB connection string:

```text
MONGO_URI=mongodb://127.0.0.1:27017/directmarket
PORT=5001
```

The backend uses port 5001 to match the frontend API URL. A safe template is
available in `backend/.env.example`. Then start the backend:

```powershell
npm start
```

Start the frontend from the project root in a second terminal:

```powershell
npm install
npm run dev
```

The frontend uses `http://localhost:5001/api` by default. To use a different
API base URL, set `VITE_API_URL` in the frontend `.env` file.

## Check the frontend

```powershell
npm run lint
npm run build
```
