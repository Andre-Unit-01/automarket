# AutoMarket

A full-stack automotive marketplace where customers can browse vehicle
listings, search and filter inventory, view vehicle details, decode
VINs, and submit vehicle reservation requests.

AutoMarket is an MVP demonstration. Reservation submission does **not**
complete a vehicle purchase or process payment.

## Features

-   **Vehicle marketplace:** Browse available vehicles from inventory
    stored in MongoDB.
-   **Search and filtering:** Search by make or model, filter by make
    and price range, and sort by price.
-   **Vehicle details:** View vehicle specifications, mileage,
    condition, pricing, and listing information.
-   **VIN decoder:** Submit a 17-character VIN and retrieve available
    vehicle information through the [NHTSA vPIC
    API](https://vpic.nhtsa.dot.gov/api/).
-   **Reservation requests:** Submit customer contact details to request
    a reservation for an available vehicle.
-   **Reservation persistence:** Store vehicle and reservation records
    in MongoDB.
-   **Availability protection:** The backend checks and updates vehicle
    availability so that a vehicle already reserved cannot be reserved
    again through the same flow.
-   **Responsive interface:** Use the marketplace on desktop and mobile
    devices.

## Technology Stack

  -----------------------------------------------------------------------
  Area                    Technology              Purpose
  ----------------------- ----------------------- -----------------------
  Frontend                React                   Builds the user
                                                  interface

  Frontend tooling        Vite                    Runs the frontend
                                                  development server and
                                                  build

  Routing                 React Router            Handles client-side
                                                  page navigation

  HTTP requests           Axios                   Communicates with the
                                                  backend and external
                                                  services

  Icons                   Lucide React            Provides interface
                                                  icons

  Backend                 Node.js                 Runs the server-side
                                                  JavaScript application

  API                     Express.js              Provides the REST API

  Database                MongoDB                 Persists vehicle and
                                                  reservation data

  ODM                     Mongoose                Defines schemas and
                                                  communicates with
                                                  MongoDB

  VIN data                NHTSA vPIC API          Decodes vehicle
                                                  identification numbers
  -----------------------------------------------------------------------

## Application Architecture

The React application sends API requests to the Express server. Express
handles application routes, reads and writes data through Mongoose, and
calls the NHTSA vPIC API from the backend for VIN decoding.

``` mermaid
flowchart TD
    A[Customer] --> B[React + Vite Frontend]
    B -->|HTTP requests with Axios| C[Express REST API]
    C --> D[Mongoose]
    D --> E[(MongoDB)]
    C -->|VIN decode request| F[NHTSA vPIC API]
    F --> C
    C --> B
    B --> A
```

The VIN decoder request is made by the backend rather than directly by
the browser.

## Project Structure

The repository is organized as a React frontend and an Express backend:

```text
automarket/
├── client/
│   ├── public/
│   │   └── vehicle-placeholder.svg.svg
│   ├── src/
│   │   ├── assets/
│   │   │   ├── hero.png
│   │   │   ├── react.svg
│   │   │   └── vite.svg
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   │   ├── Footer.jsx
│   │   │   │   ├── Footer.css
│   │   │   │   ├── Navbar.jsx
│   │   │   │   └── Navbar.css
│   │   │   ├── ui/
│   │   │   │   ├── EmptyState.jsx
│   │   │   │   ├── ErrorState.jsx
│   │   │   │   ├── LoadingState.jsx
│   │   │   │   └── State.css
│   │   │   └── vehicles/
│   │   │       ├── VehicleCard.jsx
│   │   │       ├── VehicleCard.css
│   │   │       ├── VehicleFilters.jsx
│   │   │       └── VehicleFilters.css
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Home.css
│   │   │   ├── Vehicle.jsx
│   │   │   ├── Vehicle.css
│   │   │   ├── VehicleDetails.jsx
│   │   │   ├── VehicleDetails.css
│   │   │   ├── VinDecoder.jsx
│   │   │   ├── VinDecoder.css
│   │   │   ├── ReservationForm.jsx
│   │   │   ├── ReservationForm.css
│   │   │   ├── ReservationConfirmation.jsx
│   │   │   ├── ReservationConfirmation.css
│   │   │   ├── NotFound.jsx
│   │   │   ├── NotFound.css
│   │   │   └── Navbar.css
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   ├── redesign.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── pnpm-lock.yaml
│   ├── vite.config.js
│   └── eslint.config.js
├── server/
│   ├── src/
│   │   ├── api/
│   │   │   ├── index.js
│   │   │   ├── vehicles.js
│   │   │   └── reservations.js
│   │   ├── config/
│   │   │   └── database.js
│   │   ├── data/
│   │   │   └── seed-vehicles.js
│   │   ├── models/
│   │   │   ├── vehicle.js
│   │   │   └── reservation.js
│   │   ├── services/
│   │   │   ├── carImages.js
│   │   │   └── nhtsa.js
│   │   ├── app.js
│   │   ├── env.js
│   │   ├── index.js
│   │   └── middlewares.js
│   ├── test/
│   │   ├── api.test.js
│   │   └── app.test.js
│   ├── .env.sample
│   ├── LICENSE
│   ├── package.json
│   ├── pnpm-lock.yaml
│   └── pnpm-workspace.yaml
├── .gitignore
├── package.json
├── package-lock.json
├── pnpm-lock.yaml
└── TODO.md
```

### Important directories and files

**Frontend (`client/`)**
- `src/components/layout/` contains shared layout components such as the navigation bar and footer.
- `src/components/ui/` contains reusable loading, error, and empty-state components.
- `src/components/vehicles/` contains vehicle cards and inventory filters.
- `src/pages/` contains the main application pages, including the marketplace, vehicle details, VIN decoder, and reservation flow.
- `src/services/api.js` contains the frontend API client.
- `src/assets/` contains frontend image and asset files.
- `public/` contains static public assets, including the vehicle placeholder image.

**Backend (`server/`)**
- `src/api/` contains the Express API routers for vehicles and reservations.
- `src/config/database.js` contains the MongoDB connection configuration.
- `src/data/seed-vehicles.js` contains sample vehicle inventory data.
- `src/models/` contains the Mongoose vehicle and reservation models.
- `src/services/carImages.js` contains the car-image service.
- `src/services/nhtsa.js` contains the NHTSA VIN-decoding integration.
- `src/app.js` configures the Express application.
- `src/index.js` is the backend entry point.
- `src/env.js` handles environment configuration.
- `test/` contains backend tests.

## Prerequisites

Install the following before running the project:

-   [Node.js](https://nodejs.org/) and npm
-   [pnpm](https://pnpm.io/installation)
-   [MongoDB](https://www.mongodb.com/) running locally, or a MongoDB
    Atlas database

Check the installed versions:

``` bash
node -v
npm -v
pnpm -v
```

## Installation and Setup

### 1. Clone the repository

``` bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd automarket
```

Replace `<YOUR_GITHUB_REPOSITORY_URL>` with the repository URL.

### 2. Install frontend dependencies

``` bash
cd client
npm install
```

The project uses React, React Router, Axios, and Lucide React on the
frontend.

### 3. Install backend dependencies

Open another terminal, or return to the project root:

``` bash
cd server
pnpm install
```

The backend uses the Express starter configuration with Mongoose and
Axios added for database access and HTTP requests.

### 4. Configure the backend environment

From the `server/` directory, copy the sample environment file:

``` bash
cp .env.sample .env
```

Set the values in `server/.env`:

``` env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/automarket
CLIENT_URL=http://localhost:5173
NHTSA_BASE_URL=https://vpic.nhtsa.dot.gov/api
```

For MongoDB Atlas, replace the local `MONGODB_URI` value with your Atlas
connection string. Do not commit `.env` or expose database credentials.

### 5. Configure the frontend environment

Create `client/.env.local`:

``` env
VITE_API_URL=http://localhost:5000/api/v1
```

The frontend uses this value as the base URL for backend API requests.
Do not put private credentials in Vite environment variables because
frontend variables are exposed to the browser.

### 6. Seed the vehicle inventory

The project includes a seed file at:

``` text
server/src/data/seed-vehicles.js
```

Run the seed script using the seed command defined in
`server/package.json`. The development plan specifies a `seed` script;
verify its exact command in that file before running it.

The seed data is intended to populate the database with sample vehicle
listings for the marketplace.

## Running the Application

Run the backend and frontend in separate terminals.

### Start the backend

``` bash
cd server
pnpm run dev
```

The backend is configured to use port `5000` by default.

Check the health endpoint:

``` bash
curl http://localhost:5000/api/v1/health
```

### Start the frontend

``` bash
cd client
npm run dev
```

Vite normally serves the development application at:

``` text
http://localhost:5173
```

If Vite reports a different local URL, use the URL printed in the
terminal.

## API Reference

The API is mounted under `/api/v1`.

  -------------------------------------------------------------------------------
  Method                  Endpoint                        Purpose
  ----------------------- ------------------------------- -----------------------
  `GET`                   `/api/v1/health`                Checks whether the API
                                                          is running

  `GET`                   `/api/v1/vehicles`              Retrieves available
                                                          vehicles; supports
                                                          inventory search,
                                                          filtering, and price
                                                          sorting

  `GET`                   `/api/v1/vehicles/:id`          Retrieves a vehicle by
                                                          its MongoDB ID

  `POST`                  `/api/v1/vehicles/decode-vin`   Decodes a submitted VIN
                                                          through the NHTSA vPIC
                                                          API

  `POST`                  `/api/v1/reservations`          Submits a reservation
                                                          request for an
                                                          available vehicle

  `GET`                   `/api/v1/reservations/:id`      Retrieves the safe
                                                          confirmation details
                                                          for a reservation
  -------------------------------------------------------------------------------

### Vehicle inventory query parameters

The vehicle listing endpoint supports the following filters, as
implemented in the project plan:

  Parameter       Description
  --------------- -----------------------------------------------
  Search          Search by vehicle make or model
  Make            Filter by vehicle make
  Minimum price   Set a lower price limit
  Maximum price   Set an upper price limit
  Sort            Sort by price from low to high or high to low

Refer to the backend route implementation for the exact query parameter
names and accepted values.

### VIN decoding

Send a 17-character VIN to:

``` http
POST /api/v1/vehicles/decode-vin
```

The backend calls the NHTSA `DecodeVinValuesExtended` service and
returns available decoded information, such as model year, make, model,
manufacturer, body class, and engine details.

Not every VIN will have every data field populated. The application
handles missing decoded values.

### Reservation requests

Submit a reservation request to:

``` http
POST /api/v1/reservations
```

The backend validates the vehicle and customer details, retrieves the
vehicle's current price from MongoDB, and checks availability before
creating the reservation.

The server does not trust a price or availability value supplied by the
frontend. A vehicle that is no longer available is rejected.

**Important:** A reservation is a request only. AutoMarket does not
process payments or complete vehicle purchases.

## External Image Source

Vehicle imagery is sourced using the Wikimedia Commons API:

```js
const WIKIMEDIA_API = "https://commons.wikimedia.org/w/api.php";
```

Wikimedia Commons provides media files that can be used to illustrate vehicle listings. Image availability and the applicable file licensing or attribution requirements should be checked for each image used. The README does not assume a particular image-search, caching, or attribution implementation beyond the API endpoint confirmed in the project.

## Data Models

### Vehicle

The vehicle model includes fields for:

-   Year, make, model, and optional trim
-   Optional VIN
-   Price stored as integer cents (`priceCents`)
-   Mileage and condition
-   Body style, transmission, and fuel type
-   Description and image URL
-   Dealer name
-   Availability status (`available` or `reserved`)
-   Mongoose timestamps

### Reservation

The reservation model includes:

-   Reference to the selected vehicle
-   Customer name, email, and phone number
-   Optional customer message
-   Server-derived price snapshot in integer cents
-   Reservation status (`pending`, `accepted`, or `cancelled`)
-   Mongoose timestamps

## Testing and Code Quality

The backend project includes test and lint commands:

``` bash
cd server
pnpm test
pnpm run lint
```

Run these commands from the `server/` directory. Consult the package
scripts for the exact test and lint configuration.

Before considering a change complete, test the main customer flow:

1.  Confirm MongoDB is reachable.
2.  Open the marketplace and verify that vehicle listings load.
3.  Search and filter the inventory.
4.  Open a vehicle details page.
5.  Decode a valid VIN and test invalid input.
6.  Submit a reservation request with valid customer information.
7.  Verify that the reservation is persisted and the vehicle status
    changes.
8.  Attempt to reserve the same vehicle again and verify that the
    request is rejected.
9.  Check the reservation confirmation page.
10. Check the responsive layout on desktop and mobile.

## Security and Configuration Notes

-   Keep backend secrets and database credentials in environment files
    that are excluded from Git.
-   Commit only sample environment files containing placeholder values.
-   Keep the NHTSA integration on the backend.
-   Validate user input on the server.
-   Derive reservation price and availability from the database, not
    client-submitted values.
-   Do not expose unnecessary customer information in reservation
    confirmation responses.

## Future Improvements

Potential next steps for the MVP include:

-   Add automated tests for the complete customer reservation flow.
-   Add screenshots and a recorded application demonstration.
-   Expand inventory management capabilities.
-   Add authentication and role-based access if dealer or administrator
    workflows are introduced.
-   Add deployment instructions when a production hosting environment is
    selected.

These are possible enhancements, not claims that the functionality is
currently implemented.

## Contributing

Contributions can be made through the standard GitHub workflow:

1.  Fork the repository.

2.  Create a feature branch:

    ``` bash
    git checkout -b feature/your-feature-name
    ```

3.  Make and test your changes.

4.  Commit your work:

    ``` bash
    git commit -m "Add your change description"
    ```

5.  Push the branch:

    ``` bash
    git push origin feature/your-feature-name
    ```

6.  Open a pull request describing the change.

## License

No license was specified in the supplied project plan. Add a `LICENSE`
file and update this section when a license has been selected.

## Author

Add your name and relevant professional links here:

-   **GitHub:** `<YOUR_GITHUB_PROFILE_URL>`
-   **Portfolio:** `<YOUR_PORTFOLIO_URL>`
-   **LinkedIn:** `<YOUR_LINKEDIN_PROFILE_URL>`

------------------------------------------------------------------------

Built with React, Node.js, Express, and MongoDB.
