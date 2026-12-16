# Variant 11 — Car Rental (A2)

## Student Information

- Name: Bakytzhan Magzhan
- Student ID: 1
- Group: SE-2521
- Course: Web Technologies 2 (Back End)
- Variant: 11
- Assignment: 2 — Web Application Architecture with Express

## Project Description

This project is a car rental web application built with
Node.js, Express and EJS.

In Assignment 2, I added car management, CRUD operations,
search, filtering, sorting and middleware.

The rental calculator and calculation history from
Assignment 1 are also available.

Car data is stored in a JSON file.

## Technologies

- Node.js
- Express 5
- EJS
- HTML and CSS
- JSON file storage
- Node.js built-in testing tools
- Postman
- Git and GitHub

## Features

- View all cars
- Add a new car
- View car details
- Edit car information
- Delete a car with confirmation
- Search cars by make, model and license plate
- Filter by transmission and availability
- Sort by daily rate and year
- Input validation
- Unique license plate validation
- REST API
- Rental cost calculator
- Calculation history
- Responsive interface
- Centralized error handling

## Project Structure

```text
car-rental/
├── controllers/
├── data/
│   ├── cars.json
│   └── history.json
├── lib/
├── middleware/
├── models/
├── public/
├── routes/
├── screenshots/
├── services/
├── tests/
├── views/
│   └── partials/
├── app.js
├── server.js
├── student.json
├── package.json
└── README.md
```

## Application Architecture

The application uses a layered architecture.

- Routes define application endpoints.
- Controllers handle requests and responses.
- Services contain business logic.
- Repositories read and write JSON data.
- Middleware handles validation, logging and errors.
- Views display HTML pages using EJS.

The app.js file configures the Express application.
The server.js file starts the server.

## Car Data

The application contains 8 initial car records.

Each car has the following fields:

- id
- make
- model
- year
- plate
- dailyRate
- transmission
- seats
- available
- createdAt
- updatedAt

Car IDs are generated using UUID.

Data is stored in data/cars.json using fs/promises.

## HTML Routes

| Method | Path | Description |
|---|---|---|
| GET | / | Home page |
| GET | /cars | List of cars |
| GET | /cars/new | Add car form |
| POST | /cars | Create a car |
| GET | /cars/:id | Car details |
| GET | /cars/:id/edit | Edit car form |
| POST | /cars/:id | Update a car |
| POST | /cars/:id/delete | Delete a car |
| GET | /calculator | Rental calculator |
| POST | /calculator | Calculate rental cost |
| GET | /history | Last 10 calculations |
| GET | /about | Student information |

## REST API Endpoints

| Method | Path | Description |
|---|---|---|
| GET | /api/cars | Get all cars |
| GET | /api/cars/:id | Get one car |
| POST | /api/cars | Create a car |
| PUT | /api/cars/:id | Update a car |
| DELETE | /api/cars/:id | Delete a car |
| GET | /api/calculate | Calculate rental cost |
| GET | /api/history | Get calculation history |
| DELETE | /api/history | Clear calculation history |

## Search, Filtering and Sorting

The following query parameters are supported:

| Parameter | Description |
|---|---|
| q | Search by make, model or plate |
| transmission | automatic or manual |
| available | true or false |
| sort | dailyRate or year |
| order | asc or desc |

Examples:

```text
/cars?q=Toyota

/cars?transmission=manual

/cars?available=true

/cars?sort=dailyRate&order=asc

/api/cars?sort=year&order=desc
```

Search is case-insensitive.

Invalid sorting and filtering parameters return
HTTP 400 Bad Request.

## Business Rule

Every car must have a unique license plate.

Before creating or updating a car, the service checks
if another car has the same license plate.

License plates are converted to uppercase.

If the plate already exists, the service throws
a DUPLICATE_PLATE error.

The error middleware returns HTTP 409 Conflict.

Example response:

```json
{
    "error": "Conflict",
    "message": "License plate already exists"
}
```

## Middleware

The project uses the following middleware:

- logger.js — logs HTTP method, URL, status and duration.
- validate.js — reusable input validation middleware.
- validate-car.js — car validation schema.
- load-car.js — loads a car by ID.
- not-found.js — handles unknown routes.
- error-handler.js — handles HTML and JSON errors.

## HTTP Status Codes

| Status | Description |
|---|---|
| 200 OK | Successful request |
| 201 Created | Car successfully created through API |
| 204 No Content | Successful API deletion |
| 303 See Other | Redirect after HTML form submission |
| 400 Bad Request | Invalid input |
| 404 Not Found | Car or page not found |
| 409 Conflict | Duplicate license plate |
| 500 Internal Server Error | Unexpected server error |

## Rental Calculator

The calculator from Assignment 1 is preserved.

Calculation rules:

- The return date is not included.
- Weekend surcharge is 10%.
- Full insurance adds 25% after the weekend surcharge.
- Drivers under 23 pay 3000 KZT per day.
- The deposit is 30% of the total rental cost.
- The deposit is separate from the total cost.
- Driver age must be between 18 and 100.
- Daily rate must be between 0.01 and 100000000 KZT.

### Calculation Example

- Daily rate: 10000 KZT
- Start date: 2026-12-11
- End date: 2026-12-14
- Driver age: 21
- Insurance: Full

| Description | Value |
|---|---:|
| Rental days | 3 |
| Weekend days | 2 |
| Subtotal | 30000 KZT |
| Weekend fee | 2000 KZT |
| Insurance | 8000 KZT |
| Young driver fee | 9000 KZT |
| Deposit | 14700 KZT |
| Total | 49000 KZT |

## Security and Validation

User input is validated on the server.

HTML forms also use input validation attributes.

EJS escaped output is used to display user data.
This helps prevent XSS attacks.

The application was tested with a script tag entered
as a car name. The script was displayed as text
and was not executed.

## Testing

The original Assignment 1 automated tests were run
after completing Assignment 2.

- Total tests: 8
- Passed: 8
- Failed: 0

The application was also tested manually using
Google Chrome and Postman.

Manual testing included:

- Creating, reading, updating and deleting cars
- Search, filtering and sorting
- Invalid form input
- Duplicate license plates
- HTML and JSON 404 errors
- Rental calculator
- Calculation history
- Responsive interface
- XSS protection

HTTP status 500 was not tested manually.

## Screenshots

### Home Page

![Home Page](screenshots/home-a2.png)

### Search, Filtering and Sorting

![Car Filters](screenshots/cars-filters.png)

### Car Details

![Car Details](screenshots/car-created.png)

### Updated Car

![Updated Car](screenshots/car-updated.png)

### Form Validation

![Form Validation](screenshots/html-validation-400.png)

### REST API

![REST API](screenshots/api-cars-final.png)

### 400 Bad Request

![Bad Request](screenshots/api-validation-400.png)

### 404 Not Found

![Not Found](screenshots/api-car-not-found.png)

### 409 Conflict

![Duplicate Plate](screenshots/api-duplicate-409.png)

### Rental Calculator

![Calculator](screenshots/calculator-result.png)

### Rental History

![History](screenshots/history-a2.png)

### XSS Protection

![XSS Protection](screenshots/xss-protection.png)

### Responsive Interface

![Responsive Interface](screenshots/responsive-mobile.png)

### Automated Tests

![Tests](screenshots/npm-test-a2.png)

## Conclusion

In this assignment, I learned how to build a web
application using Express and EJS.

I learned how to separate routes, controllers,
services, repositories and middleware.

I also implemented CRUD operations, JSON file storage,
input validation, search, filtering and sorting.

This assignment helped me understand backend
application architecture and REST API development.