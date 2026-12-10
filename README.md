<a id="top"></a>

<div align="center">

<a href="https://project-management-system-rust.vercel.app"><img src="docs/assets/banner.svg" alt="Project Management System: workspaces, projects, tasks, comments and reminders" width="100%"></a>

<p>
<a href="https://project-management-system-rust.vercel.app"><img src="https://img.shields.io/badge/Live_Demo-Open_the_app-6366f1?style=for-the-badge&logo=vercel&logoColor=white" alt="Live demo"></a>
<a href="https://project-management-system-server-ochre.vercel.app"><img src="https://img.shields.io/badge/API-Express_on_Vercel-0ea5e9?style=for-the-badge&logo=express&logoColor=white" alt="API"></a>
<a href="#12-getting-started"><img src="https://img.shields.io/badge/Run_it-locally-22c55e?style=for-the-badge&logo=gnubash&logoColor=white" alt="Run locally"></a>
</p>

<p>
<img src="https://img.shields.io/badge/React-19-149eca?style=flat-square&logo=react&logoColor=white" alt="React 19">
<img src="https://img.shields.io/badge/Vite-7-646cff?style=flat-square&logo=vite&logoColor=white" alt="Vite 7">
<img src="https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4">
<img src="https://img.shields.io/badge/Redux_Toolkit-2-764abc?style=flat-square&logo=redux&logoColor=white" alt="Redux Toolkit 2">
<img src="https://img.shields.io/badge/React_Router-7-ca4245?style=flat-square&logo=reactrouter&logoColor=white" alt="React Router 7">
<img src="https://img.shields.io/badge/Node.js-Express_5-339933?style=flat-square&logo=nodedotjs&logoColor=white" alt="Node.js Express 5">
<img src="https://img.shields.io/badge/Prisma-7-2d3748?style=flat-square&logo=prisma&logoColor=white" alt="Prisma 7">
<img src="https://img.shields.io/badge/PostgreSQL-Neon-4169e1?style=flat-square&logo=postgresql&logoColor=white" alt="PostgreSQL Neon">
<img src="https://img.shields.io/badge/Clerk-Auth-6c47ff?style=flat-square&logo=clerk&logoColor=white" alt="Clerk Auth">
<img src="https://img.shields.io/badge/Inngest-Jobs-111827?style=flat-square" alt="Inngest Jobs">
<img src="https://img.shields.io/badge/Nodemailer-SMTP-0f9d58?style=flat-square" alt="Nodemailer SMTP">
<img src="https://img.shields.io/badge/Vercel-Deploy-000000?style=flat-square&logo=vercel&logoColor=white" alt="Vercel Deploy">
</p>

<p>
<img src="https://img.shields.io/badge/UI-GreatStack_template_(MIT)-f59e0b?style=flat-square" alt="UI from the GreatStack template, MIT">
<img src="https://img.shields.io/badge/tests-node:test-16a34a?style=flat-square&logo=nodedotjs&logoColor=white" alt="Tests use node:test">
<img src="https://img.shields.io/github/last-commit/Prajin19/Project-Management-System?style=flat-square&color=6366f1" alt="Last commit">
<img src="https://img.shields.io/github/repo-size/Prajin19/Project-Management-System?style=flat-square&color=64748b" alt="Repo size">
</p>

<h3>Plan projects · Assign tasks · Discuss the work · Never miss a due date</h3>

<p>
<a href="#screenshots"><b>Demo</b></a> ·
<a href="#what-i-built"><b>What I Built</b></a> ·
<a href="#2-features"><b>Features</b></a> ·
<a href="#4-system-architecture"><b>Architecture</b></a> ·
<a href="#7-workflows"><b>Workflows</b></a> ·
<a href="#8-rest-api-reference"><b>API</b></a> ·
<a href="#12-getting-started"><b>Getting Started</b></a>
</p>

</div>

---

A full-stack, multi-workspace project management platform. Teams create workspaces, plan projects inside them, break projects into tasks, assign tasks to members, discuss work in task comment threads, and track progress through dashboards, calendars and analytics. Assignees get an email when a task is assigned to them and a reminder on the due date if the task is still open.

> [!NOTE]
> **Credit:** the user interface (React pages, components, layout and styling) comes from the open-source, MIT-licensed [GreatStackDev/project-management](https://github.com/GreatStackDev/project-management) template and its accompanying GreatStack tutorial. The UI design is theirs, not mine. Their license is kept in [`client/LICENSE.md`](client/LICENSE.md). What I implemented is listed in [What I Built](#what-i-built).

<table>
<tr>
<td width="33%" valign="top">

**🗂️ Workspaces**<br>
Clerk Organizations keep each team's projects and members apart.

</td>
<td width="33%" valign="top">

**📋 Projects and tasks**<br>
Status, priority, type, assignee and due date; search, filters and CSV export.

</td>
<td width="33%" valign="top">

**💬 Discussion**<br>
A comment thread on every task, open to the lead, members and the assignee.

</td>
</tr>
<tr>
<td valign="top">

**📧 Reminders**<br>
Assignment email, then a due-date reminder if the task still isn't done.

</td>
<td valign="top">

**🔐 Role-based access**<br>
Admins, team leads, members and assignees each get only what they need.

</td>
<td valign="top">

**📊 Insights**<br>
Dashboard stats, per-project analytics charts and a due-date calendar.

</td>
</tr>
</table>

The app is split into two independently deployable parts:

| Part | Folder | What it is |
|------|--------|------------|
| 🖥️ **Client** | [`client/`](client) | React 19 single-page app built with Vite, styled with Tailwind CSS, state in Redux Toolkit (UI from the GreatStack template) |
| ⚙️ **Server** | [`server/`](server) | Express 5 REST API with Prisma ORM on a Neon serverless PostgreSQL database, Clerk authentication and Inngest background jobs |

---

## Screenshots

<div align="center">
<a href="https://project-management-system-rust.vercel.app"><img src="docs/assets/demo.svg" alt="Auto-playing slideshow of the live app: dashboard, projects, task table, keyword search, analytics and calendar" width="92%"></a>
<br><sub>Auto-plays through six screens of the live app. Click to open it.</sub>
</div>

<details>
<summary><b>📸 See every screenshot as a still image</b></summary>
<br>

| Dashboard | Projects |
|-----------|----------|
| ![Dashboard with project, task and overdue counts](docs/screenshots/dashboard.jpg) | ![Projects page with search and status/priority filters](docs/screenshots/projects.jpg) |

| Task table with search, overdue filter and CSV export | Keyword search in action |
|-----------|----------|
| ![Project task table with the new search box, Overdue only toggle and Export CSV button](docs/screenshots/tasks.jpg) | ![Task table filtered by the keyword "design", export count updated to 3](docs/screenshots/tasks-search.jpg) |

| Project analytics | Project calendar |
|-----------|----------|
| ![Analytics tab with completion rate, tasks by status and by type](docs/screenshots/analytics.jpg) | ![Calendar tab with tasks on their due dates and upcoming tasks](docs/screenshots/calendar.jpg) |

</details>

Screenshots are from the live deployment, using a demo "Website Redesign" project.

<div align="right"><a href="#top">⬆ Back to top</a></div>

---

## What I Built

The starting point was the GreatStack template: a front-end-only React app with the pages, components and styling, running on dummy data. Following the GreatStack tutorial, I turned it into a working full-stack application:

| Area | What I did |
|------|-----------|
| **Backend API** | Express 5 server with routes and controllers for workspaces, projects, tasks and comments ([`server/`](server)), including per-route permission checks (workspace admin, project team lead, project member) |
| **Database** | Set up the Prisma schema that ships with the template (`client/src/assets/schema.prisma`) as the server's real schema ([`server/prisma/schema.prisma`](server/prisma/schema.prisma)), with Prisma 7 config, client generation and a Neon serverless Postgres connection through the Prisma Neon adapter |
| **Authentication** | Clerk on both sides: `ClerkProvider`, sign-in and organization screens on the client; `clerkMiddleware` plus a `protect` middleware on the server; Clerk Organizations used as workspaces |
| **Background jobs** | Inngest functions that mirror Clerk users, organizations and invitations into the database, plus a durable task-assignment job ([`server/src/inngest/index.js`](server/src/inngest/index.js)) |
| **Email** | Nodemailer emails sent when a task is assigned, and a reminder on the due date if the task is still not done (via Inngest `step.sleepUntil`) |
| **Client ↔ API wiring** | Axios instance, Redux async thunk to load workspaces, and the dialogs (create project, create task, add member, settings, comments) connected to the real API with Clerk tokens |
| **Deployment** | Two Vercel projects (static SPA plus serverless Express), environment configuration, Inngest app sync and Clerk webhooks |

### Beyond the tutorial

These are my own additions; they are not part of the GreatStack template or tutorial:

- **Task keyword search:** filters a project's tasks by title or description as you type.
- **"Overdue only" filter:** shows tasks whose due date has passed and that are not `DONE`, using a shared `isOverdue()` helper ([`client/src/utils/taskUtils.js`](client/src/utils/taskUtils.js)).
- **CSV export:** downloads exactly the tasks currently shown, after search and filters, as `<project>-tasks-<date>.csv`. It includes assignee, email, due date, an overdue flag and comment count. Values are quoted per RFC 4180, and cells starting with `=`, `+`, `-` or `@` are prefixed so spreadsheet apps don't run them as formulas ([`client/src/utils/exportCsv.js`](client/src/utils/exportCsv.js)).
- **Reset that actually resets:** the filter dropdowns are now controlled inputs, so **Reset** clears what you see as well as the filter state.
- **Dashboard stats fix:** the template's `StatsGrid` read `currentWorkspace.owner.email`, which the API never returns, so the whole dashboard went blank as soon as a workspace had tasks. It now counts "My Tasks" for the signed-in user, counts completed *projects* rather than their tasks, and computes overdue tasks correctly.
- **Assignees can update their own task status:** in the template only the team lead could change a task's status. Now the task's assignee can move their own task between To Do, In Progress and Done, and can't change anything else (title, priority, assignee, due date). The rule lives in one place on the server ([`server/utils/taskPermissions.js`](server/utils/taskPermissions.js)) and is covered by tests (`npm test` in `server/`). The task table disables the status dropdown for people who aren't allowed to change it.
- **Assignees can always discuss their task:** a task's assignee can read and post comments on that task even if they are not a project member. Access covers that one task only, not the rest of the project (`canCommentOnTask()` in the same file, also tested).
- **Remove project members:** the team lead can remove a member from **Project Settings → Team Members**. The team lead themself can't be removed. Tasks already assigned to the removed person stay assigned, and thanks to the two rules above they can still update those tasks' status and discuss them. The rules are in [`server/utils/projectPermissions.js`](server/utils/projectPermissions.js) and tested.
- **Edit and reassign tasks:** the template had no way to change a task after creating it. The team lead now gets an **Edit** button on the task page and a pencil icon on each row of the task table. The dialog edits title, description, type, priority, status, assignee and due date, and sends only the fields that changed. If a task's assignee was removed from the project, they still appear in the list (marked "not in project") so the lead can see who has it and move it to someone else.

### How I applied the skill

- **Reading code before changing it.** The dashboard crash only appeared with real data. Tracing the stack trace to `StatsGrid` showed that the UI assumed a field the backend never sent, so I fixed the client to use what the API really returns, instead of adding a field just to silence the error.
- **Designing around the existing state.** All projects and tasks are already in the Redux store. That let search, the overdue filter and CSV export run entirely in the browser with no new endpoints. The export reuses the same filtered list the table shows, so what you see is what you download.
- **Treating exported data as untrusted.** Task titles are user input, so the CSV writer escapes quotes, commas and line breaks, and guards against spreadsheet formula injection.
- **Putting rules in one tested place.** Who may change which task fields, who may comment, and who may remove members are plain functions in `server/utils/` with no database calls, so they are unit-tested with `node:test` (`npm test`). Controllers only load data and call them, and the client mirrors the same rules to grey out what you can't do.
- **Verifying on the live system.** I ran a production build and ESLint, tested the CSV and overdue helpers against edge cases (commas, quotes, newlines, formula-like titles, missing dates), deployed, and checked search, Reset and the fixed dashboard on the live site. The screenshots above come from that check.

<div align="right"><a href="#top">⬆ Back to top</a></div>

---

## Table of Contents

<table>
<tr>
<td valign="top">

- 📸 [Screenshots](#screenshots)
- 🛠️ [What I Built](#what-i-built)
- 🎯 [1. The Problem It Solves](#1-the-problem-it-solves)
- ✨ [2. Features](#2-features)
- 🧰 [3. Tech Stack and Why It Was Chosen](#3-tech-stack-and-why-it-was-chosen)
- 🏗️ [4. System Architecture](#4-system-architecture)
- 🗃️ [5. Data Model](#5-data-model)
- 🔐 [6. Roles and Permissions](#6-roles-and-permissions)
- 🔄 [7. Workflows](#7-workflows)

</td>
<td valign="top">

- 🔌 [8. REST API Reference](#8-rest-api-reference)
- ⏱️ [9. Background Jobs (Inngest)](#9-background-jobs-inngest)
- 🧩 [10. Frontend Structure](#10-frontend-structure)
- 📁 [11. Project Structure](#11-project-structure)
- 🚀 [12. Getting Started](#12-getting-started)
- ☁️ [13. Deployment](#13-deployment)
- 🐞 [14. Known Issues](#14-known-issues)
- 🔭 [15. Future Enhancements](#15-future-enhancements)
- 🙏 [16. Acknowledgements](#16-acknowledgements)

</td>
</tr>
</table>

<div align="right"><a href="#top">⬆ Back to top</a></div>

---

## 1. The Problem It Solves

Small teams often track work in a mix of spreadsheets, chat threads and email. That causes the same problems again and again:

- **No single source of truth.** Nobody knows which version of the task list is current, who owns a task, or when it is due.
- **No separation between teams or clients.** One shared board mixes unrelated work and exposes it to everyone.
- **Missed deadlines.** People forget tasks because nothing reminds them.
- **Discussion is scattered.** Decisions about a task live in chats that are hard to find later.
- **No visibility for leads.** Team leads cannot see completion rates, overdue work or workload at a glance.

This system addresses each of these:

| Problem | How the system handles it |
|---------|---------------------------|
| Scattered task lists | One database of workspaces → projects → tasks, shown on a shared dashboard |
| Mixing unrelated teams | **Workspaces** (backed by Clerk Organizations) isolate projects and members |
| Unclear ownership | Every project has a **team lead**, every task has exactly one **assignee** |
| Missed deadlines | Automatic **assignment email** plus a **due-date reminder** if the task is not `DONE` |
| Scattered discussion | A **comment thread** on every task, refreshed every 10 seconds |
| No visibility | **Stats grid, task summaries, calendar view and charts** per project |
| Unauthorized changes | **Role-based access**: workspace admins, team leads and members have different rights |

<div align="right"><a href="#top">⬆ Back to top</a></div>

---

## 2. Features

### 🔐 Authentication and accounts
- Sign up / sign in through **Clerk** (email, social logins, whatever is enabled in the Clerk dashboard).
- Profile management via Clerk's `UserButton` and user-profile modal.
- User records are kept in sync with Clerk through webhooks (create, update, delete).

### 🗂️ Workspaces
- A workspace is a **Clerk Organization**. Users can belong to many and switch between them from the sidebar dropdown.
- New users with no workspace are sent to a **Create Organization** screen.
- The last selected workspace is remembered in `localStorage`.
- Workspace admins invite members by email with the role **Admin** or **Member**.

### 📁 Projects
- Create projects with name, description, status, priority, start/end dates, team lead and team members (admins only).
- Statuses: `PLANNING`, `ACTIVE`, `ON_HOLD`, `COMPLETED`, `CANCELLED`.
- Priorities: `LOW`, `MEDIUM`, `HIGH`.
- Manual progress percentage.
- Search projects by name/description and filter by status and priority.
- Team leads add members to their project by email.

### ✅ Tasks
- Team leads create tasks with title, description, type, status, priority, assignee and due date.
- Types: `TASK`, `BUG`, `FEATURE`, `IMPROVEMENT`, `OTHER`.
- Statuses: `TODO` → `IN_PROGRESS` → `DONE`.
- Inline status change from the task table (team lead, or the task's own assignee); multi-select bulk delete (team lead).
- Filter tasks by status, type, priority and assignee.
- **Keyword search** over task titles and descriptions, and an **Overdue only** filter *(my addition)*.
- **Export CSV** of the tasks currently shown *(my addition)*.

### 💬 Collaboration
- Comment thread on each task, polled every 10 seconds, with the current user's messages aligned right.
- Email to the assignee when a task is created for them.
- Email reminder on the due date if the task is still not done.

### 📊 Insights
- **Dashboard:** total projects, completed projects, my tasks, overdue tasks; project overview; recent activity; task summary (my tasks / overdue / in progress).
- **Project analytics:** completion rate, in-progress, overdue and team-size metrics; tasks-by-status bar chart; tasks-by-type pie chart; priority breakdown.
- **Project calendar:** month grid of due dates with overdue highlighting, upcoming tasks list and overdue list.
- **Team page:** member list with roles, total members, active projects and total tasks.

### 🎨 UI
- Light / dark theme toggle, persisted in `localStorage`.
- Responsive layout with collapsible sidebar and mobile-friendly tables.
- Toast notifications for every action.

<div align="right"><a href="#top">⬆ Back to top</a></div>

---

## 3. Tech Stack and Why It Was Chosen

### Frontend (`client/`)

| Technology | Version | Purpose | Why it was chosen |
|------------|---------|---------|-------------------|
| **React** | 19 | UI library | Component model fits a dashboard made of reusable cards, dialogs and tables; huge ecosystem |
| **Vite** | 7 | Dev server and bundler | Near-instant dev start and hot reload; simple config; fast production builds |
| **Tailwind CSS** | 4 | Styling | Utility classes keep styles next to markup; built-in `dark:` variant makes the theme toggle trivial |
| **Redux Toolkit** + React-Redux | 2 / 9 | Global state | The whole workspace tree (projects → tasks → comments) is shared by many pages; `createSlice` and `createAsyncThunk` remove Redux boilerplate |
| **React Router** | 7 | Client-side routing | Nested routes under one `Layout`; query params (`?id=&tab=`) keep tabs bookmarkable |
| **Clerk React** | 5 | Auth UI and session | Ready-made sign-in, user profile, **organizations** and invitations, so no auth code had to be written |
| **Axios** | 1 | HTTP client | Shared instance with a base URL; easy `Authorization` header per request |
| **Recharts** | 3 | Charts | Declarative React chart components for the analytics tab |
| **date-fns** | 4 | Date handling | Small, tree-shakable helpers for the calendar (`eachDayOfInterval`, `isSameDay`, `isBefore`) and formatting |
| **lucide-react** | 0.540 | Icons | Consistent, tree-shakable SVG icon set |
| **react-hot-toast** | 2 | Notifications | Lightweight loading/success/error toasts |

### Backend (`server/`)

| Technology | Version | Purpose | Why it was chosen |
|------------|---------|---------|-------------------|
| **Node.js + Express** | Express 5 | REST API | Minimal, well known, and Express 5 forwards rejected promises from async handlers |
| **Prisma ORM** | 7 | Database access and schema | Type-safe queries, one schema file as the source of truth, relation `include`s for nested data, migrations |
| **PostgreSQL on Neon** | – | Database | Relational data (workspaces → projects → tasks) with foreign keys and cascades; Neon is serverless Postgres that suits serverless hosting |
| **@prisma/adapter-neon** + `@neondatabase/serverless` + `ws` | – | DB driver | Connects Prisma over WebSockets, which works in short-lived serverless functions where normal TCP pools struggle |
| **Clerk Express** | 2 | Auth middleware | Verifies the session token on every request (`req.auth()`); `clerkClient` reads users and organizations |
| **Inngest** | 4 | Event-driven background jobs | Receives Clerk webhooks and runs durable jobs such as "sleep until the due date, then email"; this is not possible in a plain serverless request |
| **Nodemailer** | 9 | Email | Sends HTML emails over any SMTP provider |
| **dotenv** | 17 | Config | Loads secrets from `.env` |
| **CORS** | 2 | Cross-origin requests | Client and server are deployed on different domains |
| **Vercel** | – | Hosting for both apps | Zero-config static hosting for the SPA and serverless functions for Express |

<div align="right"><a href="#top">⬆ Back to top</a></div>

---

## 4. System Architecture

<details open>
<summary><b>4.1 High-level architecture</b></summary>

```mermaid
flowchart LR
    subgraph Browser["User's browser"]
        SPA["React SPA<br/>(Vite build)<br/>Redux store"]
    end

    subgraph Vercel_Client["Vercel – static hosting"]
        Static["index.html + JS/CSS bundle"]
    end

    subgraph Vercel_Server["Vercel – serverless function"]
        API["Express API<br/>server.js"]
        MW["clerkMiddleware + protect"]
        CTRL["Controllers<br/>workspace / project / task / comment"]
        ING["/api/inngest<br/>Inngest handler"]
    end

    subgraph SaaS["Third-party services"]
        CLERK["Clerk<br/>Auth + Organizations"]
        INNGEST["Inngest Cloud<br/>event bus + scheduler"]
        SMTP["SMTP server"]
        NEON[("Neon PostgreSQL")]
    end

    Static --> SPA
    SPA -- "Sign-in, orgs, invites" --> CLERK
    SPA -- "REST + Bearer JWT" --> API
    API --> MW --> CTRL
    CTRL -- "Prisma (WebSocket)" --> NEON
    CTRL -- "users / org memberships" --> CLERK
    CTRL -- "inngest.send(app/task.assigned)" --> INNGEST
    CLERK -- "webhooks: user.* / organization.*" --> INNGEST
    INNGEST -- "invoke functions" --> ING
    ING -- "Prisma" --> NEON
    ING -- "Nodemailer" --> SMTP
```

</details>

<details>
<summary><b>4.2 Layered backend design</b></summary>

```mermaid
flowchart TB
    R["Routes<br/>routes/*.js"] --> M["Middleware<br/>clerkMiddleware → protect"]
    M --> C["Controllers<br/>controllers/*.js<br/>(validation + permission checks)"]
    C --> P["Data access<br/>Prisma Client (src/db.js)"]
    C --> E["Events<br/>Inngest client"]
    P --> DB[("PostgreSQL")]
    E --> F["Inngest functions<br/>src/inngest/index.js"]
    F --> P
    F --> N["Mailer<br/>configs/nodeMailer.js"]
```

</details>

<details>
<summary><b>4.3 Deployment diagram</b></summary>

```mermaid
flowchart LR
    Dev["Developer"] -- "git push" --> GH["GitHub repo"]
    GH -- "build client/" --> VC["Vercel project: client<br/>vite build → dist/<br/>SPA rewrite to /"]
    GH -- "build server/" --> VS["Vercel project: server<br/>@vercel/node → server.js<br/>postinstall: prisma generate"]
    VS --- NEON[("Neon Postgres")]
    VS --- INNGEST["Inngest Cloud<br/>(synced to /api/inngest)"]
    CLERK["Clerk"] -- "webhooks" --> INNGEST
    User["End user"] --> VC
    VC -- "VITE_BASE_URL" --> VS
```

</details>


<div align="right"><a href="#top">⬆ Back to top</a></div>

---

## 5. Data Model

Defined in [`server/prisma/schema.prisma`](server/prisma/schema.prisma). User and workspace IDs are Clerk IDs, so the database and Clerk refer to the same entities. Deleting a parent cascades to its children.

<details open>
<summary><b>5.1 Entity-relationship diagram</b></summary>

```mermaid
erDiagram
    USER ||--o{ WORKSPACE : owns
    USER ||--o{ WORKSPACE_MEMBER : "belongs via"
    WORKSPACE ||--o{ WORKSPACE_MEMBER : has
    WORKSPACE ||--o{ PROJECT : contains
    USER ||--o{ PROJECT : "leads (team_lead)"
    PROJECT ||--o{ PROJECT_MEMBER : has
    USER ||--o{ PROJECT_MEMBER : "belongs via"
    PROJECT ||--o{ TASK : contains
    USER ||--o{ TASK : "is assigned"
    TASK ||--o{ COMMENT : has
    USER ||--o{ COMMENT : writes

    USER {
        string id PK "Clerk user id"
        string name
        string email UK
        string image
        datetime createdAt
        datetime updatedAt
    }
    WORKSPACE {
        string id PK "Clerk org id"
        string name
        string slug UK
        string description
        json settings
        string ownerId FK
        string image_url
        datetime createdAt
        datetime updatedAt
    }
    WORKSPACE_MEMBER {
        string id PK
        string userId FK
        string workspaceId FK
        enum role "ADMIN | MEMBER"
        string message
    }
    PROJECT {
        string id PK
        string name
        string description
        enum priority "LOW | MEDIUM | HIGH"
        enum status "PLANNING | ACTIVE | ON_HOLD | COMPLETED | CANCELLED"
        datetime start_date
        datetime end_date
        string team_lead FK
        string workspaceId FK
        int progress
    }
    PROJECT_MEMBER {
        string id PK
        string userId FK
        string projectId FK
    }
    TASK {
        string id PK
        string projectId FK
        string title
        string description
        enum status "TODO | IN_PROGRESS | DONE"
        enum type "TASK | BUG | FEATURE | IMPROVEMENT | OTHER"
        enum priority "LOW | MEDIUM | HIGH"
        string assigneeId FK
        datetime due_date
    }
    COMMENT {
        string id PK
        string content
        string userId FK
        string taskId FK
        datetime createdAt
    }
```

Constraints worth noting:
- `WorkspaceMember` is unique on `(userId, workspaceId)` and `ProjectMember` on `(userId, projectId)`, so a user cannot be added twice.
- `User.email` and `Workspace.slug` are unique.

</details>

<details>
<summary><b>5.2 Class diagram (domain view)</b></summary>

```mermaid
classDiagram
    class User {
        +String id
        +String name
        +String email
        +String image
    }
    class Workspace {
        +String id
        +String name
        +String slug
        +Json settings
        +String ownerId
    }
    class WorkspaceMember {
        +WorkspaceRole role
        +String message
    }
    class Project {
        +String name
        +ProjectStatus status
        +Priority priority
        +Date start_date
        +Date end_date
        +int progress
        +String team_lead
    }
    class ProjectMember
    class Task {
        +String title
        +TaskStatus status
        +TaskType type
        +Priority priority
        +Date due_date
    }
    class Comment {
        +String content
        +Date createdAt
    }
    Workspace "1" o-- "*" WorkspaceMember
    User "1" o-- "*" WorkspaceMember
    Workspace "1" *-- "*" Project
    Project "1" o-- "*" ProjectMember
    User "1" o-- "*" ProjectMember
    User "1" --> "*" Project : leads
    Project "1" *-- "*" Task
    User "1" --> "*" Task : assigned
    Task "1" *-- "*" Comment
    User "1" --> "*" Comment : writes
```

</details>

<details>
<summary><b>5.3 Task lifecycle (state diagram)</b></summary>

```mermaid
stateDiagram-v2
    [*] --> TODO : created by team lead
    TODO --> IN_PROGRESS : work started
    IN_PROGRESS --> DONE : completed
    IN_PROGRESS --> TODO : moved back
    DONE --> IN_PROGRESS : reopened
    TODO --> DONE
    TODO --> [*] : deleted
    IN_PROGRESS --> [*] : deleted
    DONE --> [*] : deleted
    note right of TODO
        Not DONE on the due date
        → reminder email
    end note
```

</details>

<details>
<summary><b>5.4 Project lifecycle (state diagram)</b></summary>

```mermaid
stateDiagram-v2
    [*] --> PLANNING
    [*] --> ACTIVE : default
    PLANNING --> ACTIVE
    ACTIVE --> ON_HOLD
    ON_HOLD --> ACTIVE
    ACTIVE --> COMPLETED
    PLANNING --> CANCELLED
    ACTIVE --> CANCELLED
    ON_HOLD --> CANCELLED
    COMPLETED --> [*]
    CANCELLED --> [*]
```

</details>


<div align="right"><a href="#top">⬆ Back to top</a></div>

---

## 6. Roles and Permissions

There are three effective roles. Workspace roles come from Clerk (`org:admin` → `ADMIN`, everything else → `MEMBER`); "team lead" is per project.

```mermaid
flowchart LR
    A(["Workspace Admin"])
    L(["Project Team Lead"])
    M(["Workspace / Project Member"])

    A --> UC1["Invite members to workspace"]
    A --> UC2["Create project"]
    A --> UC3["Update any project"]
    L --> UC3b["Update own project"]
    L --> UC4["Add / remove members of own project"]
    L --> UC5["Create / update / delete tasks"]
    M --> UC9["Change status of own assigned task"]
    M --> UC6["View dashboard, projects, team"]
    M --> UC7["Comment on tasks in own projects<br/>or on tasks assigned to them"]
    M --> UC8["Receive assignment and reminder emails"]
    A --> UC6
    L --> UC6
    L --> UC7
```

| Action | Workspace Admin | Team Lead (of that project) | Member |
|--------|:---:|:---:|:---:|
| View workspaces, projects, tasks | ✅ | ✅ | ✅ |
| Invite member to workspace | ✅ | – | – |
| Create project | ✅ | – | – |
| Update project | ✅ | ✅ | – |
| Add member to project | – | ✅ | – |
| Remove member from project (not the team lead) | – | ✅ | – |
| Create / update / delete task | – | ✅ | – |
| Change status of a task assigned to you | ✅ | ✅ | ✅ |
| Comment on task (read and post) | ✅ if project member or the task's assignee | ✅ | ✅ if project member or the task's assignee |

All `/api/*` routes except `/api/inngest` go through the `protect` middleware, which returns **401** when the request carries no valid Clerk session. The permission checks in the table are done inside each controller and return **403** on failure.

<div align="right"><a href="#top">⬆ Back to top</a></div>

---

## 7. Workflows

<div align="center">
<img src="docs/assets/task-lifecycle.svg" alt="Task lifecycle: lead creates and assigns a task, an email is sent, the assignee moves it from To Do to In Progress to Done, and a reminder email goes out if it is not done by the due date" width="100%">
</div>

> [!TIP]
> Each workflow below is collapsible. Click a title to expand its diagram and step-by-step description.

<details>
<summary><b>7.1 Sign-in and workspace bootstrap</b></summary>

When the app loads, `Layout` decides what to render based on auth and workspace state.

```mermaid
flowchart TD
    Start([App loads]) --> Theme["dispatch(loadTheme)<br/>read theme from localStorage"]
    Theme --> SignedIn{Clerk user<br/>signed in?}
    SignedIn -- No --> SignIn["Show Clerk SignIn screen"]
    SignIn --> SignedIn
    SignedIn -- Yes --> Fetch["dispatch(fetchWorkspaces)<br/>GET /api/workspaces"]
    Fetch --> Loading{loading?}
    Loading -- Yes --> Spinner[Show spinner]
    Spinner --> Loading
    Loading -- No --> HasWS{Any<br/>workspaces?}
    HasWS -- No --> CreateOrg["Show Clerk CreateOrganization screen"]
    CreateOrg --> Fetch
    HasWS -- Yes --> Pick["currentWorkspace =<br/>saved id from localStorage<br/>or first workspace"]
    Pick --> App["Render Sidebar + Navbar + routed page"]
```

On the server, `GET /api/workspaces` first **syncs from Clerk** so the database is always up to date, even if a webhook was missed:

```mermaid
sequenceDiagram
    autonumber
    participant UI as React (Layout)
    participant API as Express /api/workspaces
    participant CK as Clerk API
    participant DB as PostgreSQL

    UI->>UI: getToken()
    UI->>API: GET /api/workspaces (Bearer JWT)
    API->>API: clerkMiddleware verifies JWT, protect checks userId
    par
        API->>CK: users.getUser(userId)
    and
        API->>CK: users.getOrganizationMembershipList(userId)
    end
    CK-->>API: user profile + memberships
    API->>DB: upsert User
    loop each membership
        API->>DB: upsert Workspace (id = org id)
        API->>DB: upsert WorkspaceMember (role ADMIN/MEMBER)
    end
    API->>DB: findMany workspaces where user is member<br/>include members.user, projects.tasks.assignee,<br/>projects.tasks.comments.user, projects.owner
    DB-->>API: workspace tree
    API-->>UI: { workspaces }
    UI->>UI: Redux: workspaces + currentWorkspace
```

</details>

<details>
<summary><b>7.2 Workspace creation and switching</b></summary>

1. User clicks **Create Workspace** in the `WorkspaceDropdown` → Clerk's `openCreateOrganization()` modal.
2. Clerk creates the organization and sends `clerk/organization.created` → Inngest → `sync-workspace-from-clerk` creates the `Workspace` row and an `ADMIN` `WorkspaceMember` for the creator.
3. Switching workspaces calls Clerk `setActive({ organization })` and `dispatch(setCurrentWorkspace(id))`, which also saves the id to `localStorage`.

</details>

<details>
<summary><b>7.3 Inviting a team member</b></summary>

```mermaid
sequenceDiagram
    autonumber
    actor Admin
    participant UI as InviteMemberDialog
    participant CK as Clerk
    actor Invitee
    participant IN as Inngest
    participant DB as PostgreSQL

    Admin->>UI: enter email + role (org:member / org:admin)
    UI->>CK: organization.inviteMember({ emailAddress, role })
    CK-->>Invitee: invitation email
    Invitee->>CK: accept invitation (sign up / sign in)
    CK->>IN: clerk/user.created (new users)
    IN->>DB: create User
    CK->>IN: clerk/organizationInvitation.accepted
    IN->>DB: create WorkspaceMember
    Note over UI,DB: Next GET /api/workspaces also upserts the membership from Clerk
```

There is also a server-side route `POST /api/workspaces/add-member` that adds an existing user directly to a workspace (admin only).

</details>

<details>
<summary><b>7.4 Creating a project</b></summary>

```mermaid
sequenceDiagram
    autonumber
    actor Admin
    participant UI as CreateProjectDialog
    participant API as POST /api/projects
    participant DB as PostgreSQL

    Admin->>UI: name, description, status, priority,<br/>dates, team lead, team members (emails)
    UI->>UI: require team lead
    UI->>API: { workspaceId, ...formData } + Bearer JWT
    API->>DB: find workspace + members
    alt workspace missing
        API-->>UI: 404
    else caller is not ADMIN
        API-->>UI: 403
    end
    API->>DB: team lead must be a workspace member
    alt not a member
        API-->>UI: 400 "Please select a workspace member as team lead"
    end
    API->>DB: create Project
    API->>DB: createMany ProjectMember (emails that are workspace members)
    API->>DB: re-read project with members, tasks, owner
    API-->>UI: { project, message }
    UI->>UI: dispatch(addProject) → dashboard updates instantly
```

</details>

<details>
<summary><b>7.5 Creating a task, assignment email and due-date reminder</b></summary>

This is the main end-to-end workflow and the one that uses durable background execution.

```mermaid
sequenceDiagram
    autonumber
    actor Lead as Team Lead
    participant UI as CreateTaskDialog
    participant API as POST /api/tasks
    participant DB as PostgreSQL
    participant IN as Inngest
    participant FN as send-task-assignment-mail
    participant SMTP as SMTP server
    actor Assignee

    Lead->>UI: title, description, type, status,<br/>priority, assignee, due date
    UI->>API: { ...formData, projectId, workspaceId }
    API->>DB: find project + members
    alt caller is not team lead
        API-->>UI: 403
    else assignee not in project
        API-->>UI: 400
    end
    API->>DB: create Task (assignee defaults to caller)
    API->>IN: send app/task.assigned { taskId, origin }
    API-->>UI: { task, message }
    UI->>UI: dispatch(addTask)

    IN->>FN: invoke
    FN->>DB: load task + assignee + project
    FN->>SMTP: "New Task Assignment in (project)"
    SMTP-->>Assignee: email with "View Task" link
    opt due date is not today
        FN->>FN: step.sleepUntil(due_date)  (durable, can last days)
        FN->>DB: reload task
        alt status != DONE
            FN->>SMTP: "Reminder for (project)"
            SMTP-->>Assignee: reminder email
        end
    end
```

Because the sleep is handled by Inngest and not by the server process, the reminder still fires after the serverless function has ended, after redeploys and after restarts.

</details>

<details>
<summary><b>7.6 Working on tasks</b></summary>

```mermaid
flowchart TD
    P["Project page<br/>/projectsDetail?id=…&tab=tasks"] --> F["Filter by status, type,<br/>priority, assignee"]
    F --> T["Task table"]
    T --> S["Change status in dropdown"]
    S --> PUT["PUT /api/tasks/:id { status }"]
    PUT --> R1["dispatch(updateTask)"]
    T --> Sel["Select one or more tasks"]
    Sel --> DEL["POST /api/tasks/delete { taskIds }"]
    DEL --> R2["dispatch(deleteTask)"]
    T --> Open["Click task row"]
    Open --> TD["/taskDetails?projectId=…&taskId=…"]
```

The team lead can update and delete any task in the project. A task's assignee can change only that task's status; the dropdown is disabled for everyone else, and the server returns **403** if they try anyway.

</details>

<details>
<summary><b>7.7 Task discussion (comments)</b></summary>

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant UI as TaskDetails page
    participant API as /api/comments
    participant DB as PostgreSQL

    UI->>UI: read task + project from Redux
    loop every 10 seconds while page is open
        UI->>API: fetch comments for taskId
        API->>DB: findMany Comment where taskId, include user
        API-->>UI: { comments }
    end
    User->>UI: type comment, click Post
    UI->>API: POST /api/comments { taskId, content }
    API->>DB: task → project → members
    alt not team lead, project member or the task's assignee
        API-->>UI: 403
    else
        API->>DB: create Comment
        API-->>UI: { comment }
        UI->>UI: append to thread
    end
```

</details>

<details>
<summary><b>7.8 Updating project settings and adding project members</b></summary>

- **Settings tab** → `PUT /api/projects` with name, description, status, priority, dates and progress. Allowed for workspace admins and the project's team lead. On success the client re-fetches all workspaces so every view is consistent.
- **Add member** → `POST /api/projects/:projectId/addMember { email }`. Allowed only for the team lead; rejects users who are already members or do not exist.
- **Remove member** → the remove icon next to a member in **Team Members** → confirmation (it warns if they still have open tasks) → `DELETE /api/projects/:projectId/members/:userId`. Allowed only for the team lead; the team lead can't be removed. The person's open tasks stay assigned to them; the response reports how many. The client then re-fetches the workspaces.
- **Edit task** → **Edit** on the task page, or the pencil icon in the task table (team lead only) → `EditTaskDialog` → `PUT /api/tasks/:id` with only the changed fields → the server checks the rules in `taskPermissions.js` (a new assignee must be the lead or a project member) → `updateTask` in Redux updates the task in place.

</details>

<details>
<summary><b>7.9 Clerk → database synchronisation</b></summary>

```mermaid
flowchart LR
    subgraph Clerk
        U1[user.created]
        U2[user.updated]
        U3[user.deleted]
        O1[organization.created]
        O2[organization.updated]
        O3[organization.deleted]
        I1[organizationInvitation.accepted]
    end
    subgraph Inngest_Functions["Inngest functions"]
        F1[sync-user-from-clerk]
        F2[update-user-from-clerk]
        F3[delete-user-with-clerk]
        F4[sync-workspace-from-clerk]
        F5[update-workspace-from-clerk]
        F6[delete-workspace-with-clerk]
        F7[sync-workspace-member-from-clerk]
    end
    U1 --> F1 -->|create| DBU[(User)]
    U2 --> F2 -->|update| DBU
    U3 --> F3 -->|delete + cascade| DBU
    O1 --> F4 -->|create + ADMIN member| DBW[(Workspace)]
    O2 --> F5 -->|update| DBW
    O3 --> F6 -->|delete + cascade| DBW
    I1 --> F7 -->|create| DBM[(WorkspaceMember)]
```

</details>

<details>
<summary><b>7.10 Dashboard, analytics and calendar</b></summary>

All of these are computed **on the client** from the workspace tree already in Redux, so they need no extra API calls:

- **StatsGrid:** project counts, tasks assigned to me, overdue tasks (due date passed and not `DONE`).
- **ProjectAnalytics:** counts per status / type / priority, completion rate = `DONE / total`, drawn with Recharts.
- **ProjectCalendar:** builds the month grid with `date-fns`, marks days that have tasks and days with overdue tasks, and lists upcoming and overdue tasks.
- **Team page:** members of the current workspace, active projects (not completed or cancelled) and total tasks.

</details>


<div align="right"><a href="#top">⬆ Back to top</a></div>

---

## 8. REST API Reference

Base URL: the deployed server (`VITE_BASE_URL` on the client). Every route except `/` and `/api/inngest` requires `Authorization: Bearer <Clerk session token>`.

### Workspaces – `/api/workspaces`

| Method | Path | Body | Who | Description |
|--------|------|------|-----|-------------|
| GET | `/api/workspaces` | – | any signed-in user | Syncs the user and their orgs from Clerk, then returns all their workspaces with members, projects, tasks, assignees and comments |
| POST | `/api/workspaces/add-member` | `{ email, role, workspaceId, message }` | workspace admin | Adds an existing user to the workspace as `ADMIN` or `MEMBER` |

### Projects – `/api/projects`

| Method | Path | Body | Who | Description |
|--------|------|------|-----|-------------|
| POST | `/api/projects` | `{ workspaceId, name, description, status, priority, start_date, end_date, team_lead, team_members[] }` | workspace admin | Creates a project and its members |
| PUT | `/api/projects` | `{ id, workspaceId, name, description, status, priority, start_date, end_date, progress }` | admin or team lead | Updates a project |
| POST | `/api/projects/:projectId/addMember` | `{ email }` | team lead | Adds a user to the project |
| DELETE | `/api/projects/:projectId/members/:userId` | – | team lead | Removes a member (not the team lead); returns `{ message, openTasks }` |

### Tasks – `/api/tasks`

| Method | Path | Body | Who | Description |
|--------|------|------|-----|-------------|
| POST | `/api/tasks` | `{ projectId, title, description, type, status, priority, assigneeId, due_date }` | team lead | Creates a task and emits `app/task.assigned` |
| PUT | `/api/tasks/:id` | task fields, e.g. `{ status }` | team lead (any field); assignee (`status` only) | Updates a task |
| POST | `/api/tasks/delete` | `{ taskIds: [] }` | team lead | Deletes several tasks at once |

### Comments – `/api/comments`

| Method | Path | Body | Who | Description |
|--------|------|------|-----|-------------|
| POST | `/api/comments` | `{ taskId, content }` | team lead, project member, or the task's assignee | Adds a comment |
| GET | `/api/comments/:taskId` | – | team lead, project member, or the task's assignee | Lists comments of a task with authors |

### Other

| Method | Path | Description |
|--------|------|-------------|
| GET | `/` | Health check – returns "Hello from the server!" |
| GET/POST/PUT | `/api/inngest` | Inngest endpoint for function registration and invocation |

### Status codes

| Code | Meaning |
|------|---------|
| 200 | Success |
| 400 | Invalid input (e.g. assignee not in project, duplicate member) |
| 401 | Missing or invalid Clerk session |
| 403 | Signed in but not allowed (not admin / not team lead / not a member) |
| 404 | Workspace, project, task or user not found |
| 500 | Unexpected server or database error |


<div align="right"><a href="#top">⬆ Back to top</a></div>

---

## 9. Background Jobs (Inngest)

Defined in [`server/src/inngest/index.js`](server/src/inngest/index.js), served at `/api/inngest`. Inngest app id: `project-management-platform-19`.

| Function id | Trigger event | What it does |
|-------------|---------------|--------------|
| `sync-user-from-clerk` | `clerk/user.created` | Creates the `User` row |
| `update-user-from-clerk` | `clerk/user.updated` | Updates name, email and image |
| `delete-user-with-clerk` | `clerk/user.deleted` | Deletes the user (cascades to memberships, tasks, comments) |
| `sync-workspace-from-clerk` | `clerk/organization.created` | Creates the `Workspace` and makes the creator `ADMIN` |
| `update-workspace-from-clerk` | `clerk/organization.updated` | Updates name, slug and image |
| `delete-workspace-with-clerk` | `clerk/organization.deleted` | Deletes the workspace (cascades to projects, tasks) |
| `sync-workspace-member-from-clerk` | `clerk/organizationInvitation.accepted` | Adds the invited user to the workspace |
| `send-task-assignmnet-mail` | `app/task.assigned` | Sends the assignment email, sleeps until the due date, sends a reminder if not `DONE` |

**Why Inngest instead of `setTimeout` or cron?** The server runs as a Vercel serverless function that exits after each request. Inngest stores the job's state outside the process, retries failed steps, and resumes `step.sleepUntil` days later, so a reminder is never lost.

<div align="right"><a href="#top">⬆ Back to top</a></div>

---

## 10. Frontend Structure

<details>
<summary><b>10.1 Routes</b></summary>

| Path | Page | Purpose |
|------|------|---------|
| `/` | `Dashboard` | Welcome, stats, project overview, recent activity, task summary |
| `/projects` | `Projects` | Search/filter project cards, create project |
| `/projectsDetail?id=<id>&tab=<tasks\|calendar\|analytics\|settings>` | `ProjectDetails` | Tabs for one project |
| `/taskDetails?projectId=<id>&taskId=<id>` | `TaskDetails` | Task info, project info, comment thread |
| `/team` | `Team` | Workspace members, roles, invite |

All pages render inside `Layout` (sidebar + navbar + `<Outlet/>`). `client/vercel.json` rewrites every path to `/` so deep links work on refresh.

</details>

<details>
<summary><b>10.2 Component hierarchy</b></summary>

```mermaid
flowchart TD
    main["main.jsx<br/>ClerkProvider → BrowserRouter → Redux Provider"] --> App
    App --> Toaster
    App --> Layout
    Layout --> Sidebar
    Layout --> Navbar
    Layout --> Outlet
    Sidebar --> WorkspaceDropdown
    Sidebar --> MyTasksSidebar
    Sidebar --> ProjectsSidebar
    Navbar --> ThemeToggle["Theme toggle"]
    Navbar --> UserButton["Clerk UserButton"]

    Outlet --> Dashboard
    Outlet --> Projects
    Outlet --> ProjectDetails
    Outlet --> TaskDetails
    Outlet --> Team

    Dashboard --> StatsGrid
    Dashboard --> ProjectOverview
    Dashboard --> RecentActivity
    Dashboard --> TasksSummary
    Dashboard --> CreateProjectDialog

    Projects --> ProjectCard
    Projects --> CreateProjectDialog

    ProjectDetails --> ProjectTasks
    ProjectDetails --> ProjectCalendar
    ProjectDetails --> ProjectAnalytics
    ProjectDetails --> ProjectSettings
    ProjectDetails --> CreateTaskDialog
    ProjectSettings --> AddProjectMember

    Team --> InviteMemberDialog
```

</details>

<details>
<summary><b>10.3 State management</b></summary>

```mermaid
flowchart LR
    subgraph Store["Redux store"]
        WS["workspace slice<br/>workspaces[]<br/>currentWorkspace<br/>loading"]
        TH["theme slice<br/>theme: light | dark"]
    end
    Thunk["fetchWorkspaces (async thunk)<br/>GET /api/workspaces"] --> WS
    Actions["setCurrentWorkspace · addProject ·<br/>addTask · updateTask · deleteTask"] --> WS
    TActions["toggleTheme · loadTheme · setTheme"] --> TH
    WS --> Pages["Pages and components<br/>(useSelector)"]
    TH --> HTML["dark class on html element"]
    LS[("localStorage<br/>theme, currentWorkspaceId")] <--> WS
    LS <--> TH
```

The client loads the whole workspace tree once and then updates the store **optimistically** after each successful mutation (`addProject`, `addTask`, `updateTask`, `deleteTask`). Some actions (project settings, add project member) re-run `fetchWorkspaces` instead, to get a fully fresh tree.

</details>


<div align="right"><a href="#top">⬆ Back to top</a></div>

---

## 11. Project Structure

<details>
<summary><b>📁 Show the folder tree</b></summary>

```
Project-Management-System/
├── client/                         # React SPA
│   ├── public/favicon.ico
│   ├── src/
│   │   ├── app/store.js            # Redux store
│   │   ├── features/
│   │   │   ├── workspaceSlice.js   # workspaces, projects, tasks state + fetch thunk
│   │   │   └── themeSlice.js       # light/dark theme
│   │   ├── configs/api.js          # Axios instance (VITE_BASE_URL)
│   │   ├── pages/                  # Layout, Dashboard, Projects, ProjectDetails, TaskDetails, Team
│   │   ├── components/             # dialogs, sidebars, charts, calendar, tables, cards
│   │   ├── utils/                  # taskUtils.js (isOverdue), exportCsv.js (CSV export)
│   │   ├── assets/                 # images, default avatars, template dummy data and schema
│   │   ├── App.jsx                 # routes
│   │   ├── main.jsx                # providers
│   │   └── index.css               # Tailwind entry
│   ├── index.html
│   ├── vite.config.js              # React + Tailwind plugins
│   ├── vercel.json                 # SPA rewrite
│   ├── LICENSE.md                  # GreatStack MIT license (keep)
│   └── package.json
│
├── server/                         # Express API
│   ├── server.js                   # app setup, middleware, route mounting
│   ├── routes/                     # workspace, project, task, comment routers
│   ├── controllers/                # business logic and permission checks
│   ├── middlewares/authMiddleware.js  # protect(): requires Clerk userId
│   ├── configs/
│   │   ├── nodeMailer.js           # SMTP transporter + sendEmail()
│   │   └── prisma.js               # older Prisma client setup (unused by controllers)
│   ├── src/
│   │   ├── db.js                   # Prisma client with Neon adapter (used)
│   │   ├── inngest/index.js        # Inngest client + all background functions
│   │   └── generated/prisma/       # generated Prisma client (not committed; built on install)
│   ├── prisma/schema.prisma        # database schema
│   ├── prisma.config.ts            # Prisma CLI config (DATABASE_URL_UNPOOLED)
│   ├── vercel.json                 # serverless build config
│   └── package.json
│
├── docs/screenshots/               # README screenshots
└── .gitignore                      # ignores node_modules, .env, dist/, server/src/generated/
```

</details>

<div align="right"><a href="#top">⬆ Back to top</a></div>

---

## 12. Getting Started

### 12.1 Prerequisites

- **Node.js 20+** and npm
- A **Neon** (or any PostgreSQL) database
- A **Clerk** application with **Organizations enabled**
- An **Inngest** account (or the local Inngest Dev Server)
- SMTP credentials (e.g. Brevo, Mailgun, SendGrid, Gmail app password)

### 12.2 Clone

```bash
git clone https://github.com/Prajin19/Project-Management-System.git
cd Project-Management-System
```

### 12.3 Server setup

```bash
cd server
npm install            # also runs `prisma generate`
```

Create `server/.env`:

```env
# Database (Neon)
DATABASE_URL=postgresql://...pooled-connection-string...
DATABASE_URL_UNPOOLED=postgresql://...direct-connection-string...

# Clerk
CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...

# Inngest
INNGEST_EVENT_KEY=...
INNGEST_SIGNING_KEY=...

# Email (SMTP)
SMTP_HOST=smtp-relay.brevo.com   # your provider's SMTP host
SMTP_PORT=587
SMTP_USER=...
SMTP_PASS=...
SENDER_EMAIL=you@example.com
```

Push the schema to the database:

```bash
npx prisma db push        # or: npx prisma migrate dev
```

Run the API locally. On Vercel `server.js` is exported as a serverless function; anywhere else it listens on `PORT` (default `5000`):

```bash
npm run server            # nodemon
```

Run the Inngest Dev Server in another terminal so background functions work locally:

```bash
npx inngest-cli@latest dev -u http://localhost:5000/api/inngest
```

### 12.4 Client setup

```bash
cd client
npm install
```

Create `client/.env`:

```env
VITE_CLERK_PUBLISHABLE_KEY=pk_test_...
VITE_BASE_URL=http://localhost:5000
```

```bash
npm run dev               # http://localhost:5173
```

### 12.5 Clerk configuration

1. Enable **Organizations** in the Clerk dashboard (workspaces depend on them).
2. Add a webhook endpoint that delivers to Inngest (Clerk → Webhooks → Inngest integration, or the Inngest Clerk webhook URL) and subscribe to `user.*`, `organization.*` and `organizationInvitation.accepted`.

### 12.6 Available scripts

| Folder | Script | Description |
|--------|--------|-------------|
| client | `npm run dev` | Vite dev server |
| client | `npm run build` | Production build to `dist/` |
| client | `npm run preview` | Preview the production build |
| client | `npm run lint` | ESLint |
| server | `npm run server` | Start with nodemon |
| server | `npm start` | `prisma generate` then `node server.js` |
| server | `npm test` | Run the task and project permission tests (Node's built-in test runner) |

<div align="right"><a href="#top">⬆ Back to top</a></div>

---

## 13. Deployment

Both apps are set up for **Vercel** as two separate projects:

1. **Server:** import the repo with root directory `server/`. `vercel.json` builds `server.js` with `@vercel/node` and routes every path to it. Add all server env variables. `postinstall` runs `prisma generate` during the build.
2. **Client:** import the repo with root directory `client/`. Framework preset Vite, output `dist/`. Set `VITE_CLERK_PUBLISHABLE_KEY` and `VITE_BASE_URL` (the server's Vercel URL).
3. **Inngest:** in the Inngest dashboard, sync the app with `https://<server-domain>/api/inngest`.
4. **Clerk:** add the client domain to allowed origins and point the webhooks at Inngest.

<div align="right"><a href="#top">⬆ Back to top</a></div>

---

## 14. Known Issues

<details>
<summary><b>✅ Fixed: 16 bugs found while writing this README</b></summary>

A review of the code while writing this README turned up these bugs. All are fixed in commit `42514db` and checked on the live site where marked ✅.

| Area | Problem | Fix |
|------|---------|-----|
| Comments ✅ | `prisma` was not imported and `create` used an undefined `comment` variable, so adding a comment always failed | Import the client and save `content` |
| Comments ✅ | Listing comments was registered as `POST /:taskId` while the client calls `GET` | Route is now `GET /api/comments/:taskId` |
| Comments | Anyone signed in could read any task's comments | Reading and writing comments require being the team lead, a project member, or the task's assignee |
| Tasks ✅ | Update route was the literal path `PUT /id`, so status changes never saved | Route is now `PUT /api/tasks/:id` |
| Tasks | `updateTask` responded with an undefined variable and wrote `req.body` straight into the database | Returns the updated task and only accepts editable fields; a new assignee must be a project member |
| Tasks ✅ | Bulk delete sent `{ taskId }` but the server reads `taskIds` | Client sends `taskIds` |
| Tasks | A team lead could delete tasks from other projects by mixing their IDs into one request | Delete is rejected unless all tasks belong to one project led by the caller |
| Projects ✅ | Member counts showed **0** after a reload, the Settings tab could crash, and the task form had no members to assign | `GET /api/workspaces` now includes project members |
| Projects | Choosing a project lead put the lead's user ID into the team-member *email* list | The lead's email is added instead |
| Dashboard ✅ | Stats widget crashed the whole dashboard once a workspace had tasks | Fixed in `21f1d79` (see [Beyond the tutorial](#beyond-the-tutorial)) |
| Emails | `prismatask` typo crashed the assignment job; broken description placeholder and stray text in the HTML | Rewritten template with escaped user text and a link to the task; separate reminder wording |
| Emails | Invited members got an invalid role (`toUpperCase` was not called; Clerk roles are `org:admin` / `org:member`) | Roles mapped to `ADMIN` / `MEMBER`, saved with an upsert |
| Emails | SMTP host was the placeholder `smtp.example.com` | Read from `SMTP_HOST` / `SMTP_PORT` |
| Config | Unused `configs/prisma.js` used a literal string as its connection string | File removed |
| Config | Client's default API URL pointed at the client itself (`5173`) | Defaults to `http://localhost:5000` |
| Local run | `app.listen` was commented out | Server listens on `PORT` when not running on Vercel |

</details>

### Still open

> [!WARNING]
> Assignment and reminder emails won't send from the live deployment until `SMTP_HOST` is added to the server's Vercel environment variables.

| Area | Issue |
|------|-------|
| Emails | The live server has no `SMTP_HOST` environment variable yet, so assignment and reminder emails cannot send until it is added in Vercel |
| Task form | The *create* form doesn't accept a past due date. A team lead can set one afterwards in the edit dialog |

<div align="right"><a href="#top">⬆ Back to top</a></div>

---

## 15. Future Enhancements

- **Real-time updates** with WebSockets or Server-Sent Events instead of 10-second comment polling.
- **Kanban board** with drag-and-drop between `TODO`, `IN_PROGRESS` and `DONE`.
- **Automatic project progress** calculated from completed tasks instead of a manual percentage.
- **Sub-tasks, checklists and task dependencies**, plus a **Gantt / timeline view**.
- **File attachments** on tasks and comments (e.g. S3 or Cloudinary).
- **In-app notification centre** and @mentions in comments.
- **Activity / audit log** per project and per workspace.
- **Edit and delete comments**, and markdown support.
- **Finer-grained roles** (viewer, guest, per-project admin).
- **Time tracking** and workload reports per member.
- **Search across all workspaces** and saved filters.
- **Pagination and lazy loading** instead of loading the entire workspace tree at once.
- **More automated tests** (only the task and project permission rules are tested so far: add Vitest + React Testing Library on the client and Supertest on the API) and a **CI pipeline** with GitHub Actions.
- **Input validation** with a schema library such as Zod on every endpoint, and rate limiting.
- **Integrations** with Slack, GitHub issues and Google Calendar.
- **Docker Compose** setup for one-command local development.

<div align="right"><a href="#top">⬆ Back to top</a></div>

---

## 16. Acknowledgements

- **UI:** the [GreatStackDev/project-management](https://github.com/GreatStackDev/project-management) template and the GreatStack tutorial by GreatStack, © 2025 GreatStackDev, used under the MIT License. The full license text is in [`client/LICENSE.md`](client/LICENSE.md) and must stay with the client code.
- **Database schema:** based on the Prisma schema included with that template.
- **Backend, integrations and deployment:** built while following the GreatStack tutorial; see [What I Built](#what-i-built).
- **My own work, beyond the tutorial:** search, the overdue filter, CSV export, the dashboard stats fix, assignee status updates, assignee comment access, removing project members, and the edit-and-reassign task dialog (see [Beyond the tutorial](#beyond-the-tutorial)).

---

<div align="center">

<a href="#top">⬆ Back to top</a>

<sub>UI from the <a href="https://github.com/GreatStackDev/project-management">GreatStack template</a> (MIT) · backend, integrations and additions by <a href="https://github.com/Prajin19">Prajin19</a></sub>

<a href="https://project-management-system-rust.vercel.app"><img src="https://img.shields.io/badge/Try_it-live-6366f1?style=flat-square&logo=vercel&logoColor=white" alt="Try it live"></a>

</div>
