# Incubyte Salary Management API

A simple REST API built for the Incubyte Salary Management Kata.

This project provides employee management endpoints, salary deduction calculations, and salary metrics using Node.js, Express, Prisma, TypeScript, and SQLite.

---

# Tech Stack

- Node.js
- Express.js
- TypeScript
- Prisma ORM
- SQLite
- Jest
- Supertest

---

# Features

## Employee CRUD

Implemented complete CRUD operations for employees.

Each employee contains:

- Full name
- Job title
- Country
- Salary

---

## Salary Calculation Endpoint

Calculate salary deductions and net salary based on employee country.

### Deduction Rules

| Country | TDS |
|---|---|
| India | 10% |
| United States | 12% |
| Others | 0% |

---

## Salary Metrics Endpoint

Provides salary insights such as:

- Minimum salary by country
- Maximum salary by country
- Average salary by country
- Average salary by job title

---

# Project Setup

## Install dependencies

```bash
npm install
```

---

## Setup Prisma

```bash
npx prisma generate
npx prisma migrate dev
```

---

## Run the server

```bash
npm run dev
```

Server runs on:

```txt
http://localhost:3000
```

---

# API Endpoints

## Employee Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/employees` | Create employee |
| GET | `/employees` | Get all employees |
| GET | `/employees/:id` | Get employee by ID |
| PUT | `/employees/:id` | Update employee |
| DELETE | `/employees/:id` | Delete employee |

---

## Salary Calculation

### Get net salary

```http
GET /salary/:employeeId
```

### Example Response

```json
{
  "employeeId": 1,
  "grossSalary": 100000,
  "tdsPercentage": 10,
  "deduction": 10000,
  "netSalary": 90000
}
```

---

## Salary Metrics

### Get salary metrics

```http
GET /metrics?country=india
```
### Example Response

```json
{
  "country": "india",
  "minSalary":50000,
  "maxSalary":100000,
  "avgSalary": 75000
}
```

```http
GET /metrics?jobTitle=software_engineer
```

### Example Response

```json
{
  "jobTitle": "software_engineer",
  "avgSalary": 75000
}
```

---

# Database

This project uses SQLite with Prisma ORM.

Employee country and job title values are normalized to lowercase before saving to support consistent and case-insensitive searching.

---

# Validation & Error Handling

- Request validation is handled using custom validation logic.

---

# Testing

Testing is implemented using:

- Jest
- Supertest

Run tests using:

```bash
npm test
```

The test suite covers:

- Employee CRUD operations
- Salary calculation endpoint
- Salary metrics endpoint
- Basic edge cases

---

# Implementation Details

AI tools were used during development to:

- Scaffold boilerplate code
- Improve API structure
- Refactor Prisma queries
- Generate README drafts
- Review edge cases and optimizations

All implementation decisions, debugging, and final code adjustments were manually reviewed and modified as needed.

---

# Architecture

The project follows a simple layered architecture:

- Routes
- Controllers
- Services
- Prisma database layer

This separation helps keep the code maintainable and scalable.

---

# Notes

- Built with a service-controller architecture
- Prisma aggregate queries are used for optimized salary metrics
- Query parameter filtering is supported for salary metrics
- Validation is handled before database operations

---

# Future Improvements

- Add Zod schema validation
- Add request logging
- Centralized Error Handling
- Improve test coverage
