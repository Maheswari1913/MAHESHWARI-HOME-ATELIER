# Maheswari Home Atelier - Local Run Guide

This guide describes how to start and run the Maheswari Home Atelier luxury home decor e-commerce web application.

Because the system might not have a running local MongoDB installation, we have included a **local database server utility** (`mongodb-memory-server`) that spins up a fully functional, local MongoDB instance on port `27017` in the background.

---

## Prerequisites

Ensure you have the following installed on your machine:
- [Node.js](https://nodejs.org/) (version 16 or above recommended)
- An API Client such as [Postman](https://www.postman.com/) or `curl` (for initializing Admin accounts)

---

## Step-by-Step Launch Instructions

Follow these steps in order to start the entire system:

### Step 1: Start the Local Database Server
Open a terminal, navigate to the `server` folder, and launch the local in-memory database:
```bash
cd server
npm run local-db
```
*Expected Output:*
```
Starting local in-memory MongoDB Server...
✓ Local MongoDB Server started successfully!
Connection URI: mongodb://127.0.0.1:27017/
Keep this window open to maintain the local database server.
```
> [!NOTE]
> Keep this terminal window open. Closing it will terminate your database server.

---

### Step 2: Seed the Database
Open a **new** terminal window, navigate to the `server` folder, and run the database seeder to load the 12 premium home decor products:
```bash
cd server
npm run seed
```
*Expected Output:*
```
Connecting to database for seeding...
Database connected.
Existing products cleared.
Successfully seeded 12 premium products.
Database connection closed.
```

---

### Step 3: Start the Backend API Server
In the same terminal, start the Express backend server:
```bash
npm run dev
```
*Expected Output:*
```
Server running in development mode on port 5000
✓ Connected to MongoDB database successfully.
```
The API backend is now running at `http://localhost:5000`.

---

### Step 4: Start the Frontend Client
Open a **third** terminal window, navigate to the `client` folder, and start the React dev server:
```bash
cd client
npm run dev
```
*Expected Output:*
```
  VITE v5.4.21  ready in 940 ms

  ➜  Local:   http://localhost:3000/
```
Open your browser and navigate to `http://localhost:3000` to browse the store!

---

## 🔑 Administrative Account Setup

Admin registration is disabled on the public frontend for security reasons. To access the **Admin Panel Dashboard** (add, edit, and delete products, update order status, resolve support tickets, or review messages), create an admin account using an API client like Postman:

1. Send a **POST** request to: `http://localhost:5000/api/admin/create` (or `http://localhost:5000/api/auth/admin/create`)
2. Set the `Content-Type` header to `application/json`
3. Provide the following JSON payload:
```json
{
  "fullName": "Atelier Curator Admin",
  "email": "admin@maheswari.com",
  "mobileNumber": "9876543210",
  "password": "adminsecretpassword"
}
```
4. Log in using `admin@maheswari.com` and `adminsecretpassword` on the standard login screen of the web application (`http://localhost:3000/login`) to access the admin controls.

---

## Summary of Active Ports

- **Local MongoDB Server:** Port `27017`
- **Backend Express Server:** Port `5000` (`http://localhost:5000`)
- **Frontend Client Server:** Port `3000` (`http://localhost:3000`)
