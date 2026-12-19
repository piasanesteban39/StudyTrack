# StudyTrack — Student Task Tracker

A student task tracker for organizing school activities, subjects, due dates, and task progress.

## Project structure
- `client/` — HTML, CSS, and browser JavaScript.
- `server/` — Node.js API functions for Vercel.
- `database/db_project.sql` — original MySQL design from the Week 14 package.
- `database/supabase_schema.sql` — PostgreSQL version for Supabase.
- `database/seed.sql` — sample data for testing.
- `docs/` — original project brief, CRUD map, wireframes, and style guide.
- `prototype/` — original Week 14 static prototype, retained for reference.

## Database tables
| Table | Main columns | Rules |
|---|---|---|
| users | user_id, full_name, email, password_hash, role, created_at | Primary key; email unique; role limited to student/admin |
| subjects | subject_id, user_id, subject_name, subject_code | Primary key; user_id references users |
| tasks | task_id, subject_id, task_title, description, due_date, status, created_at | Primary key; subject_id references subjects; status limited to Pending/In Progress/Completed |

## API routes
| Method | Route | Purpose |
|---|---|---|
| GET | `/api/tasks` | List tasks |
| GET | `/api/tasks?id=1` | View one task |
| POST | `/api/tasks` | Add task |
| PUT | `/api/tasks?id=1` | Update task |
| DELETE | `/api/tasks?id=1` | Delete task |
| GET | `/api/subjects` | Load subject choices |
| GET | `/api/users` | Read-only user list (development only) |

All SQL values in the task API use PostgreSQL parameter placeholders (`$1`, `$2`, etc.).

## Run locally
Requirements: Node.js LTS, npm, Git, and a Supabase project.

1. Create a Supabase project.
2. Open `database/supabase_schema.sql` in Supabase SQL Editor and run it.
3. Run `database/seed.sql` to add demo subjects and tasks.
4. In a terminal, open the `server/` folder and run `npm install`.
5. Copy `.env.example` to `.env` and set your Supabase PostgreSQL connection string as `DATABASE_URL`.
6. Set `CLIENT_ORIGIN` to the local address where your client is served (for example `http://127.0.0.1:5500`).
7. Run `npm run dev` inside `server/`.
8. Open `client/list.html` with VS Code Live Server.
9. In `client/config.js`, set `API_BASE_URL` to `http://localhost:3000/api` for local development.

## Environment variables
See `server/.env.example`:
- `DATABASE_URL` — Supabase PostgreSQL connection string. Keep private.
- `CLIENT_ORIGIN` — allowed browser origin for the client.

Never commit `.env` or expose database credentials in client-side JavaScript.

## Deployment
Deploy `server/` as one Vercel project and `client/` as a separate static Vercel project. Add `DATABASE_URL` and `CLIENT_ORIGIN` in the server Vercel Environment Variables. After deploying the server, update `client/config.js` with the server URL ending in `/api`, then deploy the client.

Live URL: studytrack-client-kohl.vercel.app

## Team and roles
| Member | Role / what they built |
|---|---|
| _Pia San Esteban_ | _Database conversion, Supabase setup_ |
| _Fe jay Pacay_ | _API routes and validation_ |
| _Danica Talaran_ | _Client pages, styling, accessibility_ |

## Changes from the Week 14 design
- Kept the original three-table design (`users`, `subjects`, `tasks`).
- Kept the original static prototype under `prototype/` as a reference.
- Added a separate `client/` folder for the browser app and a `server/` folder for API code.
- Converted the MySQL table definitions into PostgreSQL syntax for Supabase.
- Added task API endpoints and parameterized SQL queries.

## Important development limitations
This is a starter implementation, not a production-ready authenticated system. Authentication, per-user authorization, secure user management, and the full SR1–SR7 security checklist still need to be implemented and tested before real users or public data are used. The demo seed uses placeholder password values and is not suitable for login. Do not expose the `/api/users` endpoint publicly in a production deployment.
