# Library Lab Blueprint (Node + Express + MySQL)

This project is a reusable blueprint for a CRUD/API lab.

It is intentionally structured so you can quickly rename tables, fields, routes and queries during class.

## Included
- Express server
- MySQL connection pool
- CRUD for 3 entities: autores, categorias, libros
- Centralized error handling
- Reusable validators
- SQL script to create the database and insert test data
- Heavy comments so you can use it like a cheat sheet

## How to use quickly in a lab
1. Open the project before class.
2. Duplicate `.env.example` as `.env`.
3. Run the SQL script from `sql/biblioteca_lab.sql`.
4. Run `npm install`.
5. Run `npm run dev`.
6. If your professor changes entity names, keep the architecture and only rename:
   - routes
   - controllers
   - services
   - SQL table/column names

## Important mental model
Request -> Route -> Validator -> Controller -> Service -> Database

- Route: decides which controller runs
- Validator: checks params/body
- Controller: uses req/res/next only
- Service: database logic only
- Error handler: sends final error response
