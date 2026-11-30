<<<<<<< HEAD
# DirectMarket

A simple farmer-to-buyer produce marketplace built with React, Vite, Spring Boot, and MySQL. The frontend and backend are separate projects.

## Prerequisites

- Node.js and npm
- Java 17+
- Maven
- MySQL

## Database and backend

Create the database once in MySQL:

```sql
CREATE DATABASE directmarket;
```

Configure the connection in `backend/src/main/resources/application.properties`, or set `DB_URL`, `DB_USERNAME`, and `DB_PASSWORD`. Start the API:

```powershell
cd backend
mvn spring-boot:run
```

Spring Data JPA creates/updates the tables and the application seeds a small set of product categories on startup.

## Frontend

In another terminal:

```powershell
cd frontend
=======
# DirectMarket frontend

## Run locally

```powershell
>>>>>>> e85a769dcb926d07afe6fc132e6364defc54b66b
npm install
npm run dev
```

<<<<<<< HEAD
Open the Vite URL shown in the terminal. The frontend uses `http://localhost:8080/api` by default; set `VITE_API_URL` in `frontend/.env` to override it.

## Main demo flow

1. Register one farmer and one buyer account.
2. Add a product as the farmer and create an order or send a price offer as the buyer.
3. The farmer accepts an order. The buyer then uses **Pay into escrow** to create a simulated `HELD` payment.
4. The farmer marks the order delivered; the buyer confirms delivery to release the payment.

No live payment provider is connected. Passwords are stored as salted PBKDF2 hashes. Crop advisory cards are static informational guidance, not AI or live weather integrations.
=======
The app expects the Spring Boot API at `http://localhost:8080/api`. Set
`VITE_API_URL` in a `.env` file to change the API base URL.

## Check the frontend

```powershell
npm run lint
npm run build
```
>>>>>>> e85a769dcb926d07afe6fc132e6364defc54b66b
