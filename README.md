# Maheswari Home Atelier - Luxury Home Decor Store

Maheswari Home Atelier is a premium, modern, and elegant Home Décor E-Commerce web application designed to provide users with a seamless shopping experience for premium home furnishings and decorative products.

The application is split into a robust **Node.js/Express** backend and a **React/Tailwind CSS** client SPA, communicating via RESTful JSON APIs.

---

## Tech Stack

- **Frontend:** React + Tailwind CSS + React Router v6
- **Backend:** Node.js + Express.js
- **Database:** MongoDB + Mongoose
- **Auth:** JWT (JSON Web Tokens) + bcrypt
- **State Management:** React Context API (cart + auth + wishlist)

---

## Features Implemented

1. **Elegant & Premium UI:** Designed using custom luxury theme colors: Cream White (`#FCFBF7`), Light Beige (`#F5EFEB`), Warm Brown (`#8C6239`), Soft Black (`#1C1A17`), and Gold Accents (`#D4AF37`) with sleek transitions, micro-animations, and full responsiveness across mobile, tablet, and desktop viewports.
2. **User Authentication:** 
   - Sign up (Full Name, Email, Mobile Number, Password, Confirm Password).
   - Sign in (Email, Password) with secure bcrypt hashing on backend.
   - JWT session management, stored securely in client's `localStorage` and sent in headers.
3. **Curated Landing Page:** 
   - Hero promotions banner showcasing high-end interior.
   - Circular visual collections navigation (Lighting, Wall Art, Furniture, Cushions, Vases, Rugs).
   - Brand value banners, statistics counter blocks, and a spring summer exhibition showcase.
   - Contact form to transmit direct enquiries to store owners.
4. **Real-time Search & Filter Panel:** 
   - Integrated search bar in header for instant key name queries.
   - Collapsible price filter constraints (Min/Max price bounds).
   - Sorting options (New Arrivals, Prices Ascending/Descending, Top Rated reviews).
5. **Product Listing & Details Modal:** 
   - Product Cards showing images, discounts, names, ratings, short descriptions, and CTAs (Details, Buy Now).
   - Gorgeous Quick View Popup Details Modal loaded with image galleries, material specification logs, dimension charts, real-time stock indicators, and quantity adjusters.
6. **Full E-Commerce Cart & Wishlist Bag:** 
   - Context-backed cart counting and total pricing calculation.
   - Wishlist page for bookmarking premium pieces.
   - Checkout drawer collecting delivery locations and placing orders (automatic database stock decrement).
   - Customer Order History panel showing date, receipt information, and order cancellation button (available on "Pending" orders to release stock).
   - Concierge Support Ticket drawer allowing customers to file issues and review resolve status.
7. **Comprehensive Admin Panel Dashboard:**
   - **Products Catalog:** Add, View details, Edit values, and Soft Delete (hide from public view) catalog items.
   - **User Directory:** View all registrants, deactivate/activate user accounts, and delete users.
   - **Order Logs:** Monitor all sales, review shipping destinations, and update order statuses (Pending, Shipped, Delivered, Cancelled).
   - **Support Tickets:** Review customer support tickets and click to resolve.
   - **Client Messages:** Read general inquiries submitted from the website landing page contact form.

---

## Folder Structure

```
/PROJECT
  ├── /client                 # React SPA (Vite build)
  │    ├── /src
  │    │    ├── /api          # axios client instance
  │    │    ├── /components   # Navbar, Footer, ProductCard, ProductModal, ProtectedRoute
  │    │    ├── /context      # AuthContext, CartContext
  │    │    ├── /pages        # Home, Login, Register, Cart, Checkout, Wishlist, Orders, Tickets, Profile, AdminDashboard
  │    │    ├── App.jsx
  │    │    ├── index.css
  │    │    └── main.jsx
  │    ├── index.html
  │    ├── package.json
  │    └── tailwind.config.js
  │
  └── /server                 # Express API Backend
       ├── /middleware        # authMiddleware (JWT & role checks)
       ├── /models            # User, Product, Order, Ticket, Message Mongoose models
       ├── /routes            # auth, products, orders, tickets, messages routes
       ├── .env.example
       ├── package.json
       ├── seed.js            # MongoDB seed script (12 premium items)
       └── server.js
```

---

## Setup & Run Instructions

Ensure you have [Node.js](https://nodejs.org/) and a running [MongoDB](https://www.mongodb.com/try/download/community) server instance.

### 1. Database Seeding
First, navigate to the `server` directory, configure `.env` if needed, and run the database seeder to prefill the catalog with 12 luxury decor items:
```bash
cd server
npm install
npm run seed
```

### 2. Launch Backend Express Server
Start the development server with hot-reload enabled:
```bash
npm run dev
```
The server will boot on `http://localhost:5000`.

### 3. Launch Frontend Client
Open a new terminal session, navigate to the `client` directory, install packages, and boot the Vite server:
```bash
cd client
npm install
npm run dev
```
The client application will launch on `http://localhost:3000`.

---

## Creating Admin Accounts

Admin registration is **not** available through the public website for security. Admin profiles must be initialized using the dedicated API endpoint:

- **Endpoint:** `POST http://localhost:5000/api/auth/admin/create`
- **Content-Type:** `application/json`
- **Request Payload:**
```json
{
  "fullName": "Atelier Curator Admin",
  "email": "admin@maheswari.com",
  "mobileNumber": "9988776655",
  "password": "adminsecretpassword"
}
```

Once created, you can log in with this email and password directly on the website login page (`http://localhost:3000/login`) to access the complete **Admin Panel Dashboard**!
