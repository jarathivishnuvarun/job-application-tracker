# JobTrack — Smart Job Application Tracker

**Developer:** Jarathi Vishnu Varun  
**Assignment:** Frigga Cloud — Software Developer Intern  
**Stack:** MongoDB · Express.js · React · Node.js  
**Status:** Implemented and manually tested locally, December 2026

## 1. Project overview

JobTrack is a full-stack application that helps job seekers organize applications in one place instead of maintaining scattered spreadsheets, notes and emails. Users can record opportunities, track recruitment stages, search their records and view a summary of their application pipeline.

The project demonstrates a practical MERN workflow, reusable components, REST API design, database persistence, input validation, error handling and responsible use of the CodeZero AI IDE (Code0) extension.

![JobTrack dashboard](screenshots/dashboard.png)

## 2. Features

- Create, view, edit and delete job applications.
- Record company, position, location, application date, status, job URL and notes.
- Track five stages: Applied, Assignment, Interview, Offer and Rejected.
- View dashboard counts for all applications and each stage.
- Search by company, position or location; filter by status and clear filters.
- Confirm deletion before sending a destructive API request.
- Display dates and timestamps in Indian Standard Time (Asia/Kolkata), while MongoDB stores date values in UTC.
- Validate required fields, dates, status values and HTTP/HTTPS job links.
- Display loading, success, error and empty states.
- Use responsive layouts and keyboard-accessible controls.

## 3. Technology stack

| Technology | Purpose |
|---|---|
| React | Component-based UI and state management |
| Vite | Frontend development server and production build |
| Axios | HTTP requests to REST API |
| Lucide React | Interface icons |
| CSS | Responsive layout, design tokens and component styles |
| Node.js | Backend JavaScript runtime |
| Express.js | HTTP routing and middleware |
| MongoDB Atlas | Persistent cloud database |
| Mongoose | Schema, validation and database operations |
| dotenv | Backend environment configuration |
| cors | Cross-origin requests during local development |
| Nodemon | Optional development server restart utility |
| Postman | Manual API testing |
| Git / GitHub | Version control and source distribution |
| CodeZero AI IDE | Assisted planning, implementation and review |

## 4. Architecture

```mermaid
flowchart LR
    U[User] --> R[React UI]
    R --> A[Axios service]
    A --> E[Express routes]
    E --> C[Job controller]
    C --> M[Mongoose Job model]
    M --> D[(MongoDB Atlas)]
    D --> M --> C --> E --> A --> R
```

The frontend handles presentation, form validation and local UI state. The service layer centralizes HTTP calls. Express routes delegate requests to controllers, which validate inputs and perform database operations through Mongoose. Responses return JSON to the frontend, which updates the application list and dashboard.

### Main workflow

1. React fetches existing jobs when the application loads.
2. The user enters application details in the form.
3. The frontend validates input and sends a POST request.
4. The backend validates the payload and saves the document.
5. The response updates React state and the dashboard.
6. Editing sends a PUT request; confirmed deletion sends a DELETE request.
7. Refreshing the page retrieves persisted records from MongoDB.

Search and status filtering operate on the loaded list. Dashboard statistics intentionally represent the entire application pipeline, not only filtered results.

## 5. Project structure

```text
job-application-tracker/
├── backend/
│   ├── config/db.js
│   ├── controllers/jobController.js
│   ├── models/Job.js
│   ├── routes/jobRoutes.js
│   ├── server.js
│   ├── package.json
│   ├── package-lock.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── JobForm.jsx
│   │   │   ├── JobCard.jsx
│   │   │   ├── JobList.jsx
│   │   │   ├── SearchFilter.jsx
│   │   │   └── ConfirmDialog.jsx
│   │   ├── services/jobService.js
│   │   ├── utils/dateUtils.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   ├── package-lock.json
│   └── .env.example
├── screenshots/
├── .gitignore
└── README.md
```

The tree shows the principal files; generated dependencies and local environment files are omitted. Match import capitalization to actual filenames before running on a case-sensitive system.

## 6. Installation and local setup

### Prerequisites

- Node.js and npm compatible with the project's Vite version
- Git
- MongoDB Atlas account and cluster
- Two terminal windows
- Postman (optional, for manual API testing)

Clone the submitted repository using its GitHub clone URL, or download and extract the source. Open the project root in VS Code.

### Backend

```powershell
cd backend
npm ci
Copy-Item .env.example .env
```

Configure the local `backend/.env`:

```dotenv
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the placeholder with your own Atlas connection string targeting the `jobtracker` database. Create a database user and authorize your current IP in Atlas. Never commit the actual connection string or credentials.

```powershell
node server.js
```

Expected startup:

```text
MongoDB Atlas connected
Server running on port 5000
```

![Database connection](screenshots/database-connection.png)

### Frontend

Open a second terminal at the project root.

```powershell
cd frontend
npm ci
Copy-Item .env.example .env
```

Set `frontend/.env`:

```dotenv
VITE_API_URL=http://localhost:5000/api/jobs
```

```powershell
npm run dev
```

Open http://localhost:5173 (or the URL printed by Vite). Keep both servers running. The frontend environment variable is public configuration, not a place for secrets.

If a lockfile is unavailable, use `npm install` instead of `npm ci`. On macOS/Linux, use `cp .env.example .env` instead of `Copy-Item`.

### Quality checks

From the frontend directory:

```powershell
npm run lint
npm run build
npm audit
```

From the backend directory:

```powershell
npm audit --omit=dev
npm audit
```

## 7. Data model

Database: `jobtracker` · Collection: `jobs`

| Field | Type | Rules |
|---|---|---|
| `_id` | ObjectId | MongoDB-generated identifier |
| `company` | String | Required, trimmed |
| `position` | String | Required, trimmed |
| `location` | String | Optional, trimmed, default empty |
| `status` | String | Enum: Applied, Assignment, Interview, Offer, Rejected; default Applied |
| `appliedDate` | Date | Defaults to `Date.now` when omitted |
| `jobLink` | String | Optional, trimmed; HTTP/HTTPS URL validation |
| `notes` | String | Optional, trimmed, default empty |
| `createdAt` | Date | Mongoose-generated timestamp |
| `updatedAt` | Date | Mongoose-managed timestamp |

`timestamps: true` manages creation and modification timestamps. `Date.now` is a function reference evaluated for new documents, not a fixed timestamp. The frontend initializes the date field using IST and formats stored date values using `Intl`/locale formatting with `Asia/Kolkata`.

## 8. REST API reference

Base URL: `http://localhost:5000/api/jobs`

| Method | Endpoint | Purpose | Success |
|---|---|---|---|
| GET | `/api/jobs` | List applications, newest created first | 200 |
| GET | `/api/jobs/:id` | Retrieve one application | 200 |
| POST | `/api/jobs` | Create application | 201 |
| PUT | `/api/jobs/:id` | Update allowed fields | 200 |
| DELETE | `/api/jobs/:id` | Delete application | 200 |

The root GET `/` is a simple backend availability check.

### Example create request

```json
{
  "company": "Example Company",
  "position": "Software Developer Intern",
  "location": "Remote",
  "status": "Assignment",
  "appliedDate": "2026-12-12",
  "jobLink": "https://example.com/jobs",
  "notes": "Complete the technical assignment"
}
```

### Example update request

```json
{
  "status": "Interview",
  "notes": "Technical interview scheduled"
}
```

### Response conventions

Successful responses contain `success: true` and `data`, with an operation-specific message where applicable. DELETE intentionally returns the deleted document. Validation errors return HTTP 400; invalid IDs return 400; valid IDs with no matching document return 404; unexpected server errors return 500.

Example invalid URL response (observed in Postman):

```json
{
  "success": false,
  "message": "Validation error",
  "errors": [
    "Job link must be a valid HTTP or HTTPS URL"
  ]
}
```

Controllers allowlist writable fields, validate ObjectIds and use Mongoose update validators. Invalid date casts during updates are handled as client errors rather than generic server errors.

## 9. Application screenshots

The following images are actual frames from the development demonstration recording, not generated mockups. Sample application records are shown.

### Application cards
![Application cards](screenshots/job-cards.png)

### Add application
![Add application](screenshots/add-job.png)

### Edit application
![Edit application](screenshots/edit-job.png)

### Search and filter
![Search results](screenshots/search-filter.png)

## 10. CodeZero AI IDE usage — five activities

CodeZero was used as a development assistant inside VS Code. I reviewed its proposals, controlled command permissions, tested outputs independently and used ChatGPT for additional explanations and manual corrections. AI-generated output was not treated as proof of correctness.

### Activity 1 — Planning and architecture

**Task:** Define a manageable MERN project addressing a real problem.

**CodeZero contribution:** Proposed application features, architecture, folder structure, schema, REST endpoints and implementation workflow.

**Independent decisions:** Selected job tracking as the practical use case; prioritized CRUD, dashboard and filters over authentication; chose UTC storage with IST presentation.

**Outcome:** A scoped implementation plan and clear separation between frontend, backend and database.

![CodeZero planning](screenshots/codezero-planning.png)

### Activity 2 — MongoDB integration

**Task:** Connect Express to MongoDB Atlas using reusable configuration.

**CodeZero contribution:** Assisted creation of `config/db.js` and server startup integration using Mongoose and environment variables.

**Independent verification:** Reviewed the proposed changes, configured Atlas locally, approved appropriate changes and ran `node server.js`. The terminal confirmed Atlas connection and port 5000.

**Outcome:** Persistent database connectivity with startup dependent on successful connection. Credentials remain outside committed source.

### Activity 3 — Backend CRUD and validation

**Task:** Implement the Job model, controller functions and routes.

**CodeZero contribution:** Assisted schema generation and the five CRUD operations, including validation and response handling.

**Independent verification:** Checked syntax and module exports, tested required fields and enum validation, exercised endpoints in Postman and inspected stored records in Atlas. When an invalid update date initially returned 500, I added explicit CastError handling with ChatGPT guidance and retested.

**Outcome:** Working CRUD API with successful and negative request handling. A stalled AI response was handled by switching models and requesting smaller implementation tasks.

![CodeZero schema work](screenshots/codezero-schema.png)

### Activity 4 — React frontend and responsive UI

**Task:** Build an interactive frontend for the backend API.

**CodeZero contribution:** Assisted generation of the Axios service, React components and CSS styling.

**Independent verification:** Reviewed generated code and corrected component issues with ChatGPT guidance, including the delete service response, form validation, status display and confirmation-dialog behavior. Manually tested creation, editing, deletion, search, filtering and persistence. The date utilities were implemented manually and tested.

**Outcome:** Functional responsive dashboard with reusable components, IST formatting and a confirmation workflow. The UI was tested locally.

![CodeZero frontend service](screenshots/codezero-frontend.png)

### Activity 5 — Testing, debugging and security review

**Task:** Review the complete application, identify genuine defects and verify fixes.

**CodeZero contribution:** Produced an initial and revised source review covering validation, API behavior, accessibility, dependency security and submission readiness.

**Independent verification and decisions:**

- Rejected incompatible shell commands and requested Windows PowerShell-compatible, read-only operations.
- Retained `default: Date.now` because it is correct Mongoose behavior.
- Retained unfiltered dashboard statistics by design.
- Retained deleted-document response and existing Mongoose enum validation.
- Retained the disabled cancellation behavior during an in-flight deletion to avoid misleading users.
- Accepted the missing backend URL validation finding, but improved the proposed prefix-only regex using URL parsing and an HTTP/HTTPS protocol allowlist with ChatGPT guidance.
- Verified both actual `.env` files were ignored and untracked using Git commands.
- Ran dependency audits; addressed the reported `nodemon`/`minimatch` development dependency issue by pinning `nodemon@3.1.11`, as recommended by the local audit, then reran the audit.
- Repeated functional and regression tests after the changes.

**Outcome:** Invalid job links are rejected by the backend, final backend and frontend audits reported zero known vulnerabilities, and local regression testing was completed.

![CodeZero revised review](screenshots/codezero-review.png)

## 11. Testing and debugging results

Testing was manual, using Postman, the browser, Atlas and terminal commands. Results reflect the development session and developer-confirmed final checks; no automated test suite or CI run is claimed.

### Backend test matrix

| Test | Observed/expected result after fixes | Status |
|---|---|---|
| GET empty collection | 200, empty list | Passed |
| POST valid application | 201, saved document | Passed |
| GET all jobs | 200 | Passed |
| GET existing ID | 200 | Passed |
| PUT status and notes | 200, updated document | Passed |
| Verify record in Atlas | Persisted document | Passed |
| POST missing required field | 400 | Passed |
| POST invalid status | 400 | Passed |
| GET malformed ID | 400 | Passed |
| GET nonexistent valid ID | 404 | Passed |
| PUT invalid status | 400 | Passed |
| PUT invalid date | 400 after correction | Passed |
| DELETE existing record | 200 | Passed |
| GET deleted record | 404 | Passed |

### URL validation

The FTP URL rejection was directly captured in Postman. The remaining URL checks were confirmed completed by the developer during final testing.

| Input / operation | Expected result |
|---|---|
| FTP URL | 400 |
| JavaScript URL | 400 |
| Incomplete `https://` | 400 |
| Malformed URL | 400 |
| Valid HTTPS URL | 201 on creation |
| Empty optional URL | 201 on creation |
| Invalid URL during update | 400 |

![Invalid URL rejected](screenshots/api-url-validation.png)

![Invalid date rejected after correction](screenshots/api-date-validation.png)

### Final regression checklist

All 13 checks were marked passed by the developer:

- Backend startup and MongoDB connection.
- Frontend lint and production build.
- Add, edit and delete operations.
- Search and status filtering.
- Required-field and URL validation.
- Persistence after refresh.
- Mobile responsiveness.
- No unexpected browser console errors.

### Dependency and credential checks

| Check | Result |
|---|---|
| Backend audit before remediation | 2 moderate findings |
| Backend production-only audit | 0 reported vulnerabilities |
| Backend audit after remediation | 0 reported vulnerabilities |
| Frontend audit | 0 reported vulnerabilities |
| Actual backend/frontend `.env` files | Ignored and untracked at time of check |

![Final backend audit](screenshots/security-audit.png)

Audit results are point-in-time findings, not a guarantee of complete security.

## 12. Error handling and security decisions

- Validate input at both UI and API boundaries.
- Use a strict MongoDB ID check before database lookup.
- Allowlist writable properties and enable update validation.
- Use environment variables for database credentials.
- Restrict job links to HTTP/HTTPS and use safe new-tab link attributes.
- Prevent accidental deletion through confirmation and disabled controls during submission.
- Review AI-generated commands before granting permission.

Before publishing, verify staged files and screenshot contents again. Do not publish raw setup recordings or credentials.

## 13. Known limitations and future scope

This is a local demonstration project, not a production multi-user service.

- No authentication, authorization or per-user data isolation; do not expose the current API publicly with real user data.
- Search and filtering operate client-side; pagination and server-side search would help larger datasets.
- No automated unit/integration suite or CI pipeline is claimed.
- Production deployment, restrictive CORS configuration, security headers, rate limiting and monitoring remain future work.
- Reminder notifications, advanced analytics and CSV export are potential enhancements.
- Date presentation is intentionally IST-focused rather than user-configurable.

## 14. Live Deployment

- **Live Application:** [JobTrack](https://job-application-tracker-three-beige.vercel.app)
- **Backend API:** [REST API](https://job-track-backend-nine.vercel.app/api/jobs)

Both frontend and backend are deployed on Vercel, with MongoDB Atlas as the cloud database.

Production testing has been completed, including CRUD operations, search, filtering, data persistence and responsive design.

## 15. Conclusion

JobTrack demonstrates end-to-end MERN development: designing a practical workflow, implementing a REST API, persisting records in MongoDB, creating a responsive React interface and validating behavior through manual testing. The project also demonstrates responsible AI-assisted development through CodeZero, independent review, targeted corrections and verification of results.
