# Lab 16 — Resources & Static Array CRUD in NestJS

NestJS project (`lab16-resources`) covering:
1. **(A)** Student resource (`nest g resource student`)
2. **(A)** Static array CRUD API for `/student`
3. **(C)** Static array CRUD API for 3 arrays: `/student`, `/faculty`, `/product`

## Commands (From Scratch)

```bash
nest new lab16-resources
cd lab16-resources
nest g resource student
nest g resource faculty
nest g resource product
npm run start:dev
```
*(Choose `REST API` and `Yes` for CRUD entry points when prompted.)*

## Endpoints

Each resource (`/student`, `/faculty`, `/product`) supports:
- `GET /student` — get all
- `GET /student/1` — get by id
- `POST /student` — create (`{"name": "Ravi", "branch": "CSE"}`)
- `PATCH /student/1` — update
- `DELETE /student/1` — delete

Same routes apply for `/faculty` (`name`, `department`) and `/product` (`name`, `price`).
