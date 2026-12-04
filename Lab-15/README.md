# Lab 15 — Providers & Modules in NestJS

Simple NestJS project (`lab15-providers`) demonstrating:
1. `StudentService` with `findAll`, `findOne`, `insert`, `update`, and `delete`
2. Combining `StudentController` and `StudentService`
3. `StudentModule` imported into `AppModule`

## Commands (From Scratch)

```bash
nest new lab15-providers
cd lab15-providers
nest g module student
nest g service student
nest g controller student
npm run start:dev
```

Server runs at `http://localhost:3000`.

## Endpoints to Test

- `GET http://localhost:3000/student` (`findAll`)
- `GET http://localhost:3000/student/1` (`findOne`)
- `POST http://localhost:3000/student` (`insert`)
- `PUT http://localhost:3000/student/1` (`update`)
- `DELETE http://localhost:3000/student/1` (`delete`)
