# Student Management REST API

A RESTful API built using **Node.js, Express.js, and MySQL** to manage student records with complete CRUD operations.

## Features

- Register a new student
- Retrieve all students
- Retrieve a student by ID
- Update student details
- Delete student records
- MySQL database integration
- REST API testing using Postman
- Duplicate email validation

## Technologies Used

- Node.js
- Express.js
- MySQL
- MySQL2
- Postman
- dotenv
- CORS

## Project Structure

```text
STUDENT-MANAGEMENT-API/
├── config/
│   └── db.js
├── controllers/
│   └── studentController.js
├── routes/
│   └── studentRoutes.js
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── server.js
```

## Installation and Setup

1. Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

2. Navigate into the project:

```bash
cd STUDENT-MANAGEMENT-API
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file and configure your MySQL credentials:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=YOUR_MYSQL_PASSWORD
DB_NAME=student_management
DB_PORT=3306
PORT=5000
```

5. Start the server:

```bash
npm run dev
```

Server runs at `http://localhost:5000`.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/students` | Register student |
| GET | `/api/students` | Get all students |
| GET | `/api/students/:id` | Get student by ID |
| PUT | `/api/students/:id` | Update student |
| DELETE | `/api/students/:id` | Delete student |

## Testing

All API endpoints were tested using **Postman** with a MySQL database.

## Author

**Rubitha R.**

GitHub: https://github.com/rubithaaa

