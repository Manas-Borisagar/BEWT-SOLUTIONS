# Lab 17 (A) — NestJS REST API with MySQL & TypeORM

Simple NestJS CRUD API (`lab17-typeorm`) for the `students` table in MySQL using TypeORM.

## Commands (From Scratch)

```bash
nest new lab17-typeorm
cd lab17-typeorm
npm install @nestjs/typeorm typeorm mysql2 dotenv
nest g resource student
```

## MySQL Setup

1. Create database in MySQL:
   ```sql
   CREATE DATABASE studentdb;
   ```
2. Update `.env` inside `lab17-typeorm`:
   ```env
   DB_HOST=localhost
   DB_PORT=3306
   DB_USER=root
   DB_PASS=your_mysql_password
   DB_NAME=studentdb
   ```
3. Run the server:
   ```bash
   npm run start:dev
   ```

## Endpoints (`http://localhost:3000/student`)

- `GET /student` — get all students
- `GET /student/1` — get one student by `StudentID`
- `POST /student` — create student:
  ```json
  {
    "StudentName": "Maanas",
    "StudentAge": 20,
    "StudentGender": "Male",
    "StudentRollNo": "24010101031",
    "StudentSemester": 4
  }
  ```
- `PATCH /student/1` — update student
- `DELETE /student/1` — delete student
