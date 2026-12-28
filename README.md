# Variant 11 — Car Rental (A3)

## Student Information

- Name: Bakytzhan Magzhan
- Student ID: 1
- Group: SE-2521
- Course: Web Technologies 2 (Back End)
- Variant: 11 — Car Rental
- Assignment 3: API and Database Integration with PostgreSQL

## Project Description

This project is a car rental web application built with Node.js, Express, EJS and PostgreSQL.

In Assignment 3, car management was moved from JSON files to a relational database. Customers and rentals were added as related entities. The application provides CRUD operations, search, filtering, sorting, pagination, a rental transaction, a report and an external vehicle API.

The HTML pages, rental calculator and calculation history from the previous assignments are also available. Calculation history still uses JSON file storage; cars, customers and rentals use PostgreSQL.

## Technologies

- Node.js (recommended: version 24 LTS)
- Express 5 and EJS
- PostgreSQL and node-postgres (`pg`)
- dotenv
- HTML and CSS
- Postman
- Git and GitHub

## Installation and Setup

1. Install Node.js and PostgreSQL. Make sure the PostgreSQL service is running.
2. Create an empty PostgreSQL database (for example, `car_rental`) in pgAdmin or psql.
3. Open the project folder in the terminal and install the dependencies:

   ```bash
   npm install
   ```

4. Copy `.env.example` to `.env` and enter your local database credentials. Example configuration:

   ```dotenv
   PORT=3001
   DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/car_rental
   NHTSA_BASE_URL=https://vpic.nhtsa.dot.gov/api/vehicles
   ```

   Replace the example password and database name with your actual local values. If the password includes special URL characters, URL-encode it. Do not commit the real `.env` file to GitHub.

5. Create the database tables and seed the initial data:

   ```bash
   npm run db:setup
   ```

6. Start the application:

   ```bash
   npm start
   ```

7. Open [http://localhost:3001](http://localhost:3001) in the browser.

If Windows PowerShell blocks `npm.ps1`, use `npm.cmd install`, `npm.cmd run db:setup` and `npm.cmd start` instead.

Other available commands:

| Command | Description |
|---|---|
| `npm run dev` | Start the server with file watching |
| `npm test` | Run Node.js built-in tests |
| `npm run db:setup` | Run the SQL schema and seed scripts |

## Project Structure

```text
car-rental/
├── controllers/
├── data/
├── db/
│   ├── pool.js
│   ├── schema.sql
│   ├── seed.sql
│   └── setup.js
├── lib/
├── middleware/
├── models/
├── postman/
│   ├── Car-Rental-A3.postman_collection.json
│   └── Car-Rental-Local.postman_environment.json
├── public/
├── routes/
├── screenshots/
├── services/
├── tests/
├── views/
│   └── partials/
├── .env.example
├── app.js
├── server.js
├── student.json
├── package.json
├── AI_USAGE.md
└── README.md
```

The application uses a layered architecture:

- Routes define the endpoints.
- Controllers handle HTTP requests and responses.
- Services contain business rules and transactions.
- Repositories execute SQL queries using the shared database connection pool.
- Middleware handles validation, logging and errors.
- EJS views render HTML pages.

I changed the car repository to work with PostgreSQL. I also updated the service and controller to handle database pagination and the new API response structure.

I chose `pg` instead of an ORM because I wanted to write SQL directly and understand parameterized queries, JOINs and transactions.

## Database Design (ER Diagram)

```mermaid
erDiagram
    CARS ||--o{ RENTALS : has
    CUSTOMERS ||--o{ RENTALS : makes

    CARS {
        uuid id PK
        varchar make
        varchar model
        integer year
        varchar plate UK
        numeric daily_rate
        varchar transmission
        integer seats
        boolean available
        timestamptz created_at
        timestamptz updated_at
    }

    CUSTOMERS {
        uuid id PK
        varchar full_name
        varchar email UK
        varchar phone
        timestamptz created_at
    }

    RENTALS {
        uuid id PK
        uuid car_id FK
        uuid customer_id FK
        date start_date
        date end_date
        timestamptz created_at
    }
```

There are three main tables:

- **cars** — vehicle information and daily rental price.
- **customers** — customer name, unique email and phone number.
- **rentals** — the connection between a car and a customer, with rental dates.

A car can have many rentals and a customer can have many rentals. Each rental belongs to one car and one customer. This creates a many-to-many relationship between cars and customers through the rentals table.

### Keys and Constraints

Each table has a UUID primary key. The rentals table has foreign keys to cars and customers.

| Constraint | Purpose |
|---|---|
| UNIQUE on cars.plate | Prevent duplicate license plates |
| UNIQUE on customers.email | Prevent duplicate customer emails |
| CHECK on cars.year | Accept years from 2000 to the current year |
| CHECK on cars.plate | Validate the license plate format |
| CHECK on cars.daily_rate | Require a positive daily price |
| CHECK on cars.transmission | Allow automatic or manual |
| CHECK on cars.seats | Require 2–9 seats |
| CHECK on rentals dates | Require end_date > start_date |
| NOT NULL | Require important fields |

Both rental foreign keys use `ON DELETE RESTRICT`. A car or customer cannot be deleted while related rentals exist. I chose RESTRICT because rental records should not be removed accidentally when deleting a car or customer. The API returns HTTP 409 for a conflicting deletion.

Indexes are defined for car make/model and for both foreign keys in the rentals table.

The seed script supplies sample cars, customers and rentals so that the application can be tested after database setup.

## HTML Routes

| Method | Path | Description |
|---|---|---|
| GET | / | Home page |
| GET | /cars | List, search and filter cars |
| GET | /cars/new | Add a car form |
| POST | /cars | Create a car |
| GET | /cars/:id | Car details |
| GET | /cars/:id/edit | Edit a car form |
| POST | /cars/:id | Update a car |
| POST | /cars/:id/delete | Delete a car |
| GET | /calculator | Rental calculator form |
| POST | /calculator | Calculate rental cost |
| GET | /history | Last 10 calculations |
| GET | /about | Student information |

## REST API Endpoints

| Method | Endpoint | Success | Description |
|---|---|---:|---|
| GET | /api/cars | 200 | Get cars with filters and pagination |
| GET | /api/cars/:id | 200 | Get one car with its rentals |
| POST | /api/cars | 201 | Create a car |
| PUT | /api/cars/:id | 200 | Update all editable car fields |
| DELETE | /api/cars/:id | 204 | Delete a car |
| GET | /api/cars/:id/rentals | 200 | Get rentals for a car |
| POST | /api/cars/:id/rentals | 201 | Create a rental for a car |
| GET | /api/customers | 200 | Get all customers |
| GET | /api/customers/:id | 200 | Get a customer |
| POST | /api/customers | 201 | Create a customer |
| PUT | /api/customers/:id | 200 | Update a customer |
| DELETE | /api/customers/:id | 204 | Delete a customer |
| GET | /api/customers/:id/rentals | 200 | Get rentals for a customer |
| GET | /api/rentals | 200 | Get all rentals |
| GET | /api/rentals/:id | 200 | Get one rental |
| POST | /api/rentals | 201 | Create a rental |
| DELETE | /api/rentals/:id | 204 | Delete a rental |
| GET | /api/reports/rentals | 200 | Rental statistics by car |
| GET | /api/external/models?q=Toyota | 200 | Find models from NHTSA |
| GET | /api/cars/:id?include=external | 200 | Car details with external enrichment |
| GET | /api/calculate | 200 | Calculate rental cost |
| GET | /api/history?limit=20 | 200 | Get calculation history |
| DELETE | /api/history | 204 | Clear calculation history |

### Request Examples

Create a car (`POST /api/cars`):

```json
{
  "make": "Toyota",
  "model": "Corolla",
  "year": 2022,
  "plate": "987TST99",
  "dailyRate": 25000,
  "transmission": "automatic",
  "seats": 5,
  "available": true
}
```

Use a unique license plate when sending this request. The car creation response has status 201 and a Location header.

Create a rental (`POST /api/cars/:id/rentals`):

```json
{
  "customerId": "<existing-customer-uuid>",
  "startDate": "2035-06-01",
  "endDate": "2035-06-04"
}
```

Replace the car UUID in the URL and customer UUID in the body with existing records.

## Search, Filtering, Sorting and Pagination

The car list accepts the following query parameters:

| Parameter | Example | Purpose |
|---|---|---|
| q | Toyota | Search by make, model or plate |
| transmission | automatic | Filter by transmission |
| available | true | Filter by availability |
| sort | dailyRate | Sort by dailyRate or year |
| order | asc | Ascending or descending |
| page | 1 | Page number |
| limit | 5 | Number of records per page |

Example:

```text
/api/cars?q=Toyota&transmission=automatic&available=true&sort=dailyRate&order=asc&page=1&limit=5
```

The response uses the following structure (illustrative empty page):

```json
{
  "data": [],
  "meta": {
    "page": 1,
    "limit": 5,
    "total": 0
  }
}
```

Search and filter values are passed as SQL parameters. Sorting uses a whitelist of allowed column names. This prevents user input from becoming part of an SQL identifier.

## Rental Transaction

Creating a rental uses a database transaction in the rental service.

1. BEGIN starts the transaction.
2. SELECT ... FOR UPDATE locks the selected car.
3. The service checks car availability and the customer ID.
4. It checks whether another rental overlaps the requested dates.
5. INSERT creates the rental.
6. UPDATE changes the car's updated_at timestamp.
7. COMMIT saves both database changes.
8. If an operation fails, ROLLBACK cancels the transaction.

The database client is released in a finally block.

The overlap condition is:

```sql
WHERE car_id = $1
  AND start_date < $3::date
  AND end_date > $2::date
```

Here $2 is the new start date and $3 is the new end date.

The return date is not included in the rental period, so one rental may start on the day the previous rental ends. Overlapping dates return HTTP 409 Conflict. Locking the car helps prevent two simultaneous requests from booking the same car for overlapping dates.

## Rental Report

The endpoint `GET /api/reports/rentals` returns rental statistics grouped by car. The report combines the cars and rentals tables using JOIN, GROUP BY and aggregate functions.

The following SQL illustrates the report calculation:

```sql
SELECT
    c.id AS "carId",
    c.make,
    c.model,
    COUNT(r.id)::int AS "totalRentals",
    COALESCE(SUM(r.end_date - r.start_date), 0)::int AS "totalDays",
    COALESCE(
        SUM((r.end_date - r.start_date) * c.daily_rate), 0
    )::float8 AS "estimatedRevenue"
FROM cars c
LEFT JOIN rentals r ON r.car_id = c.id
GROUP BY c.id, c.make, c.model
ORDER BY c.make, c.model, c.id;
```

COUNT returns the number of rentals. SUM calculates the total rental days and estimated revenue. LEFT JOIN allows cars without rentals to be included. Revenue is an estimate based on the current daily rate and rental length; it is not the full calculator price with insurance or other fees.

## External API Integration

The project uses the NHTSA Vehicle Product Information Catalog (vPIC) API to look up vehicle models by make.

- External API base URL: `https://vpic.nhtsa.dot.gov/api/vehicles`
- Application endpoint: `GET /api/external/models?q=Toyota`
- Car enrichment: `GET /api/cars/:id?include=external`

The external API is called on the server, not directly from the browser.

The response contains only the required fields:

| Field | Description |
|---|---|
| make | Vehicle make |
| modelCount | Number of models calculated from the result |
| models | Array of model names |

The car details endpoint can also include the external source and enrichment object. The external client uses a five-second timeout and an in-memory cache for successful lookups.

A wrong upstream URL returns HTTP 502. A timeout is handled as HTTP 504. Invalid or empty user input returns 400, and an unknown vehicle make returns 404.

## Validation and Error Handling

User input is validated before database operations. The PostgreSQL constraints provide another level of data validation.

| PostgreSQL code | Meaning | HTTP status |
|---|---|---:|
| 23505 | Unique constraint violation | 409 |
| 23503 | Foreign key violation | 409 |
| 23514 | CHECK constraint violation | 400 |
| 22P02 | Invalid data syntax, such as invalid UUID | 400 |

The application uses centralized error handling. It returns understandable error messages instead of raw database errors.

Other HTTP statuses used by the application include 200, 201, 204, 303, 404, 500, 502 and 504.

## Rental Calculator

The calculator from Assignment 1 is preserved:

- The return date is excluded.
- The weekend surcharge is 10%.
- Full insurance adds 25% after the weekend surcharge.
- Drivers under 23 pay an additional 3000 KZT per day.
- The deposit is 30% of the rental total and is separate from it.

Example:

```text
/api/calculate?dailyRate=10000&startDate=2026-12-11&endDate=2026-12-14&insurance=full&driverAge=21
```

The rental total is 49000 KZT and the deposit is 14700 KZT.

## Testing with Postman

Import both files from the `postman/` directory into Postman and select the Car Rental Local A3 environment.

The collection has 36 requests. It checks HTTP status codes, response structure, filters, CRUD, related records, reports, external data and negative cases. Created test-record IDs are stored in collection variables and reused by later requests.

The Cleanup folder deletes the records created by the collection. The history-clearing request is opt-in because it would delete calculation history.

### Test Results

| Test run | Requests run | Passed assertions | Failed |
|---|---:|---:|---:|
| Main collection run | 34 | 76 | 0 |
| External API failure test | 1 | 2 | 0 |
| Total | 35 | 78 | 0 |

The main run completed in 5.779 seconds with an average response time of 71 ms. The external API failure test returned 502 and passed both assertions.

The full history deletion request was intentionally excluded from the run to preserve existing calculation history. The 78 checks are Postman test assertions, not 78 separate HTTP requests.

### How to Reproduce the 502 Test

Keep the main server running on port 3001. In a separate Windows PowerShell terminal, run:

```powershell
$env:PORT = "3002"
$env:NHTSA_BASE_URL = "http://127.0.0.1:1"
npm.cmd start
```

In Postman, send the request **Upstream Failure → 502 - Upstream Unavailable**, which uses `failureBaseUrl` (port 3002).

The expected response is HTTP 502 Bad Gateway. This test does not change the real .env file. Stop the second server with Ctrl+C and close its terminal after the test.

### Screenshots

#### Postman Collection Runner

![Postman Collection Runner](screenshots/postman_collection_runner.png)

#### External API Failure — 502 Bad Gateway

![External API Failure](screenshots/api_502.png)

## Conclusion

In this assignment, I learned how to connect a Node.js application to PostgreSQL and work with related tables. I also practiced parameterized queries, SQL transactions, reports, external API calls and automated API testing with Postman.
