# AutoMarket — One-Day MVP TODO

A small full-stack automotive marketplace that can be built in one focused coding day. Customers can browse seeded vehicle listings, search and filter inventory, view vehicle details, submit a reservation request, and decode a VIN using the NHTSA vPIC API.

**Stack:** JavaScript, React, Vite, Node.js, Express.js, MongoDB, Mongoose, Axios.

**Target:** 6–8 focused hours. This assumes Node.js, npm, and a MongoDB database are available.

**Definition of done:** A customer can open the React site, browse vehicles served by Express, search and filter the inventory, view a vehicle, decode a VIN, submit a reservation request, and see a confirmation. Vehicles and reservations are persisted in MongoDB.

> **Scope rule:** Finish the complete customer flow before adding optional features. This is a reservation-request demo, not a real vehicle-sale or payment platform.

# TODO

## 1. Check the development environment

- [x] Open a terminal in the directory where you keep projects
- [x] Check Node.js is installed: `node -v`
- [x] Check npm is installed: `npm -v`
- [x] Check pnpm is installed: `pnpm -v`
- [x] Install pnpm if it is missing: `npm install -g pnpm`
- [x] Choose MongoDB Atlas or an already-installed local MongoDB instance
- [x] Confirm the MongoDB database connection details are available

## 2. Create the project from the beginning

Run these commands in order. They create the root project, use the Express starter you selected, and generate the React application with Vite.

- [x] Create and enter the root project folder:

  ```bash
  mkdir automarket
  cd automarket
  ```

- [x] Generate the Express API inside `server/`:

  ```bash
  npx create-express-api@latest -d server
  ```

- [x] Generate the React application inside `client/`:

  ```bash
  npm create vite@latest client -- --template react
  ```

- [x] Install React dependencies:

  ```bash
  cd client
  npm install
  npm install axios react-router-dom lucide-react
  cd ..
  ```

- [x] Install the backend packages using the Express starter's package manager:

  ```bash
  cd server
  pnpm add mongoose axios
  cd ..
  ```

- [x] Check that the Express starter files are present before changing anything
- [x] Keep the generated Express configuration and scripts; do not create a second Express app
- [x] If the generator created a nested `server/.git` folder, remove that nested repository so the project has one root Git repository
- [x] Initialize Git at the root of `automarket/`:

  ```bash
  git init
  ```

## 3. Understand and extend the generated project structure

The Express generator already creates the Express application, server entry point, API router, environment validation, middleware, and test setup. Extend those files rather than replacing them.

- [x] Confirm the generated backend structure resembles:

  ```text
  server/
  ├── src/
  │   ├── api/
  │   │   ├── index.js          # Existing API router; add app routes here
  │   │   └── emojis.js         # Starter example route; optional to remove later
  │   ├── app.js                # Existing Express app; keep and configure it
  │   ├── env.js                # Existing Zod environment validation; extend it
  │   ├── index.js              # Existing server entry point; connect DB before listen
  │   └── middlewares.js        # Existing 404 and error middleware
  ├── test/
  │   └── app.test.js           # Existing starter test
  ├── .env.sample
  ├── package.json
  └── ...starter configuration files
  ```

- [x] Confirm the Vite frontend structure resembles:

  ```text
  client/
  ├── src/
  │   ├── assets/
  │   ├── App.jsx
  │   ├── App.css
  │   ├── index.css
  │   └── main.jsx
  ├── index.html
  └── package.json
  ```

- [x] Create the additional backend folders and files from the project root:

  ```bash
  mkdir -p server/src/config
  mkdir -p server/src/models
  mkdir -p server/src/services
  mkdir -p server/src/data

  touch server/src/config/database.js
  touch server/src/models/vehicle.js
  touch server/src/models/reservation.js
  touch server/src/services/nhtsa.js
  touch server/src/data/seed-vehicles.js
  touch server/src/api/vehicles.js
  touch server/src/api/reservations.js
  ```

- [x] Create the additional frontend folders and files from the project root:

  ```bash
  mkdir -p client/src/components/layout
  mkdir -p client/src/components/vehicles
  mkdir -p client/src/pages
  mkdir -p client/src/services

  touch client/src/components/layout/Navbar.jsx
  touch client/src/components/layout/Footer.jsx
  touch client/src/components/vehicles/VehicleCard.jsx
  touch client/src/components/vehicles/VehicleFilters.jsx

  touch client/src/pages/Home.jsx
  touch client/src/pages/Vehicles.jsx
  touch client/src/pages/VehicleDetails.jsx
  touch client/src/pages/VinDecoder.jsx
  touch client/src/pages/ReservationForm.jsx
  touch client/src/pages/ReservationConfirmation.jsx
  touch client/src/pages/NotFound.jsx

  touch client/src/services/api.js
  ```

- [x] Use the generated `server/src/api/index.js` as the route aggregator
- [x] Use the generated `server/src/app.js` to configure Express and mount the API router
- [x] Keep the generated `server/src/index.js` as the server entry point
- [x] Do not create `server/src/server.js`; the generated starter uses `src/index.js`

## 4. Configure environment variables and Git

- [x] Create `server/.env` by copying the starter sample:

  ```bash
  cp server/.env.sample server/.env
  ```

- [x] Add the following values to `server/.env`:

  ```env
  NODE_ENV=development
  PORT=5000
  MONGODB_URI=mongodb://127.0.0.1:27017/automarket
  CLIENT_URL=http://localhost:5173
  NHTSA_BASE_URL=https://vpic.nhtsa.dot.gov/api
  ```

- [x] For MongoDB Atlas, replace the local `MONGODB_URI` with the Atlas connection string
- [x] Extend `server/src/env.js` so its existing Zod schema validates `MONGODB_URI`, `CLIENT_URL`, and `NHTSA_BASE_URL` in addition to `NODE_ENV` and `PORT`
- [x] Create `client/.env.local`:

  ```env
  VITE_API_URL=http://localhost:5000/api/v1
  ```

- [x] Create or update the root `.gitignore` so it ignores:
  - [x] `node_modules/`
  - [x] `dist/`
  - [x] `coverage/`
  - [x] `server/.env`
  - [x] `client/.env.local`
  - [x] local log files
- [x] Keep `.env.sample` or `.env.example` in Git with placeholder values only
- [x] Verify real credentials and connection strings are not tracked by Git

## 5. Configure MongoDB and Mongoose

-[x] Create the MongoDB connection in `server/src/config/database.js`

- [x] Import Mongoose and connect using `MONGODB_URI`
- [x] Export a reusable `connectDatabase()` function
- [x] Call `connectDatabase()` from the existing `server/src/index.js` before starting the Express listener
- [x] Handle connection failures without starting the API in a broken state
- [x] Configure CORS in `server/src/app.js` to allow `CLIENT_URL`
- [x] Keep the existing Helmet, Morgan, JSON parsing, not-found, and error middleware
- [x] Add `GET /api/v1/health` to confirm the API is running
- [x] Start the backend and confirm the server listens on port `5000`
- [x] Confirm the health endpoint returns JSON

## 6. Create the vehicle and reservation models

- [x] Create `server/src/models/vehicle.js`
- [x] Add the vehicle fields:
  - [x] `year`
  - [x] `make`
  - [x] `model`
  - [x] `trim` (optional)
  - [x] `vin` (optional for seeded demo vehicles)
  - [x] `priceCents` (store money as integer cents)
  - [x] `mileage`
  - [x] `condition` (new or used)
  - [x] `bodyStyle`
  - [x] `transmission`
  - [x] `fuelType`
  - [x] `description`
  - [x] `imageUrl`
  - [x] `dealerName`
  - [x] `status` (available or reserved)
  - [x] Mongoose timestamps
- [x] Add basic schema validation and sensible defaults
- [x] Create `server/src/models/reservation.js`
- [x] Add a reference to the selected vehicle
- [x] Store customer name, email, and phone number
- [x] Store an optional customer message
- [x] Store `priceCents` as a price snapshot from the server-side vehicle record
- [x] Add reservation status (pending, accepted, or cancelled)
- [x] Add Mongoose timestamps
- [x] Export both models

## 7. Seed sample vehicle inventory

- [x] Create `server/src/data/seed-vehicles.js`
- [x] Connect to MongoDB from the seed script
- [x] Add 8–12 sample vehicles with realistic makes, models, years, mileage, and prices
- [x] Add a valid image URL or local fallback image for every vehicle
- [x] Use integer cents for all vehicle prices
- [x] Clear or safely upsert the demo records so rerunning the seed script does not create duplicates
- [x] Add a `seed` script to `server/package.json` that runs the seed file with the `.env` file loaded
- [x] Run the seed script from the `server/` directory
- [x] Confirm the sample vehicles exist in MongoDB

## 8. Build the vehicle API

The Express starter mounts its API router at `/api/v1`. Add the vehicle and reservation routers to the existing `server/src/api/index.js`.

- [x] Create `server/src/api/vehicles.js`
- [x] Register the vehicle router in the existing `server/src/api/index.js`
- [x] Implement `GET /api/v1/vehicles`
  - [x] Return only vehicles with `status: available`
  - [x] Support search by make or model
  - [x] Support filtering by make
  - [x] Support minimum price
  - [x] Support maximum price
  - [x] Support sorting by price (low-to-high and high-to-low)
  - [x] Return an empty array when nothing matches
- [x] Implement `GET /api/v1/vehicles/:id`
  - [x] Validate the MongoDB ID
  - [x] Return the requested vehicle
  - [x] Return 404 when no vehicle exists
- [x] Use consistent JSON response shapes
- [x] Handle invalid query parameters and database errors
- [x] Test the vehicle endpoints using curl, Postman, or the starter's Supertest setup

## 9. Integrate the NHTSA VIN decoder

- [ ] Review the NHTSA vPIC API documentation: https://vpic.nhtsa.dot.gov/api/
- [ ] Create the integration in `server/src/services/nhtsa.js`
- [ ] Keep the NHTSA request on the Express backend; do not call NHTSA directly from React
- [ ] Use Axios to call `DecodeVinValuesExtended`
- [ ] Set a request timeout
- [ ] Implement `POST /api/v1/vehicles/decode-vin` in `server/src/api/vehicles.js`
- [ ] Validate that a submitted VIN is 17 characters before calling NHTSA
- [ ] Extract available fields:
  - [ ] Model year
  - [ ] Make
  - [ ] Model
  - [ ] Manufacturer
  - [ ] Body class or vehicle type, when available
  - [ ] Engine information, when available
- [ ] Normalize missing or empty values instead of assuming every VIN has every field
- [ ] Return a consistent JSON response to React
- [ ] Handle invalid VINs, missing fields, NHTSA errors, and request timeouts
- [ ] Test with a sample VIN and an invalid VIN

## 10. Build the React application and pages

- [ ] Configure React Router in the existing `client/src/App.jsx`
- [ ] Create a reusable Axios instance in `client/src/services/api.js`
- [ ] Read the backend URL from `VITE_API_URL`
- [ ] Create the navigation bar in `Navbar.jsx`
- [ ] Create the footer in `Footer.jsx`
- [ ] Create reusable loading, error, and empty-state UI
- [ ] Build `Home.jsx` with a marketplace introduction and featured vehicles
- [ ] Build `Vehicles.jsx` as the main inventory page
- [ ] Build `VehicleCard.jsx` to display a vehicle image, year, make, model, mileage, and price
- [ ] Build `VehicleFilters.jsx` for search, make, and price filters
- [ ] Build `VehicleDetails.jsx` for vehicle information and reservation action
- [ ] Build `VinDecoder.jsx` with a VIN input and decoded results
- [ ] Build `ReservationForm.jsx` for customer details
- [ ] Build `ReservationConfirmation.jsx` to show a submitted reservation
- [ ] Build `NotFound.jsx` for unknown routes
- [ ] Add responsive styling for desktop and mobile
- [ ] Format prices as USD currency
- [ ] Add a fallback image if a vehicle image fails to load

## 11. Build the reservation API and customer flow

- [ ] Create `server/src/api/reservations.js`
- [ ] Register the reservation router in the existing `server/src/api/index.js`
- [ ] Implement `POST /api/v1/reservations`
- [ ] Validate vehicle ID, customer name, email, and phone on the server
- [ ] Fetch the vehicle from MongoDB on the server
- [ ] Reject the request if the vehicle does not exist or is not available
- [ ] Do not trust a price or availability value sent by the React client
- [ ] Atomically change the vehicle from available to reserved using a conditional MongoDB update
- [ ] Create the reservation using the vehicle price read from MongoDB
- [ ] Restore vehicle availability if reservation creation fails after the status update
- [ ] Return the new reservation ID and a safe confirmation summary
- [ ] Implement `GET /api/v1/reservations/:id` for the confirmation page
- [ ] Avoid returning unnecessary customer information from the confirmation endpoint
- [ ] In `VehicleDetails.jsx`, link the reservation button to the reservation form for that vehicle
- [ ] Submit the reservation form to the Express API
- [ ] Navigate to the confirmation page after a successful response
- [ ] Clearly state that the submission is a reservation request and not a completed vehicle purchase
- [ ] Confirm a second customer cannot reserve the same vehicle while it is marked reserved

## 12. Test the complete application

- [ ] Start MongoDB or confirm the Atlas database is reachable
- [ ] Start the Express server from `server/` with `pnpm run dev`
- [ ] Start the React app from `client/` with `npm run dev`
- [ ] Confirm the React home page loads
- [ ] Confirm seeded vehicles appear in the marketplace
- [ ] Test search by make
- [ ] Test search by model
- [ ] Test minimum and maximum price filters
- [ ] Test price sorting
- [ ] Open a vehicle detail page
- [ ] Confirm an unknown vehicle ID displays a useful error
- [ ] Decode a valid VIN
- [ ] Submit an invalid VIN and confirm a validation message appears
- [ ] Submit a reservation with valid customer details
- [ ] Confirm the reservation is saved in MongoDB
- [ ] Confirm the vehicle changes to reserved
- [ ] Attempt to reserve the same vehicle again and confirm the request is rejected
- [ ] Confirm the reservation confirmation page shows the correct reservation and vehicle
- [ ] Test mobile and desktop layouts
- [ ] Run the Express starter test command: `pnpm test` from `server/`
- [ ] Run the Express starter linter: `pnpm run lint` from `server/`
- [ ] Fix blocking errors before adding optional features

## 13. Finish the README and Git repository

- [ ] Document what AutoMarket does
- [ ] List prerequisites: Node.js, npm, pnpm, and MongoDB
- [ ] Document the project structure
- [ ] Document how to install frontend dependencies
- [ ] Document how to install backend dependencies
- [ ] Document MongoDB configuration and environment variables
- [ ] Document how to seed demo vehicles
- [ ] Document how to start the backend and frontend in separate terminals
- [ ] Document the vehicle, VIN decoder, health, and reservation endpoints
- [ ] State clearly that checkout creates a reservation request and does not process payment
- [ ] Add screenshots of the finished application if time allows
- [ ] Verify `.env` and `.env.local` files are not committed
- [ ] Review `git status`
- [ ] Commit the completed MVP:

  ```bash
  git add .
  git commit -m "Build AutoMarket one-day MVP"
  ```

## 14. Deploy only if the MVP is complete

- [ ] Choose a host for the React frontend
- [ ] Choose a host for the Express backend
- [ ] Use MongoDB Atlas or another hosted MongoDB database
- [ ] Configure production environment variables
- [ ] Configure production CORS to allow only the deployed frontend origin
- [ ] Deploy the backend
- [ ] Deploy the frontend
- [ ] Test the deployed health endpoint
- [ ] Test the live vehicle catalog
- [ ] Test the live VIN decoder
- [ ] Submit a test reservation request
- [ ] Confirm the reservation is saved in the production database
- [ ] Add the deployed URL to the README

## 15. Optional improvements — only after the one-day MVP works

- [ ] Add pagination to the vehicle catalog
- [ ] Add body-style and transmission filters
- [ ] Add a favorites list using browser local storage
- [ ] Add vehicle comparison
- [ ] Add an admin-only vehicle editor
- [ ] Add email notifications for reservation requests
- [ ] Add additional tests for vehicle and reservation routes
- [ ] Research a licensed live inventory provider for a later version
- [ ] Add authentication and dealer accounts in a later version
- [ ] Add Stripe or another payment provider only in a later version

---

# Final one-day completion checklist

- [ ] Backend starts without errors
- [ ] Frontend starts without errors
- [ ] MongoDB connection works
- [ ] Seeded vehicles display in React
- [ ] Search and filters work
- [ ] Vehicle detail pages work
- [ ] NHTSA VIN decoder works
- [ ] Reservation requests are saved in MongoDB
- [ ] A reserved vehicle cannot be reserved a second time
- [ ] Confirmation page works
- [ ] README contains setup and run instructions
- [ ] Changes are committed to Git

## Useful references

- Express starter used by this project: https://github.com/w3cj/express-api-starter
- Express generator CLI: https://github.com/w3cj/create-express-api
- Vite documentation: https://vite.dev/guide/
- NHTSA vPIC API documentation: https://vpic.nhtsa.dot.gov/api/
- Mongoose documentation: https://mongoosejs.com/docs/
