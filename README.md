# Person Management API (Backend)

This is the Node.js and MongoDB backend for the Person Management assignment. It provides a RESTful API to Create, Read, Update, and Delete (CRUD) person records.

## Prerequisites

Before running this project, make sure you have the following installed:

1.  **Node.js** (v12 or higher)
2.  **MongoDB** (Ensure the service is running locally)

## Installation

1.  Navigate to this folder in your terminal:
    ```bash
    cd backend
    ```

2.  Install the dependencies:
    ```bash
    npm install
    ```

## How to Run

1.  Make sure your local MongoDB server is running.
2.  Start the Node.js server:
    ```bash
    node server.js
    ```
3.  The server will start on: `http://localhost:3000`

## API Endpoints

You can test these endpoints using Postman or connect them to the Angular Frontend.

### 1. Get All People
* **URL:** `GET /person`
* **Description:** Returns a list of all people.
* **Response:** JSON Array

### 2. Create a Person
* **URL:** `POST /person`
* **Description:** Adds a new person to the database.
* **Body (JSON):**
    ```json
    {
      "name": "Rahul",
      "age": 25,
      "gender": "Male",
      "mobile": "9876543210"
    }
    ```

### 3. Update a Person
* **URL:** `PUT /person/:id`
* **Description:** Updates an existing person by their ID.
* **Body (JSON):** (Send the fields you want to update)

### 4. Delete a Person
* **URL:** `DELETE /person/:id`
* **Description:** Deletes a person by their ID.

## Database Configuration

The application connects to a local MongoDB instance at:
`mongodb://localhost:27017/personDB`

If your MongoDB is running on a different port or URL, please update the connection string in `server.js`.
