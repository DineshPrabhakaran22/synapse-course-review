# Feature list & sitemap for Across eCampus

# Roles & shorthand

- **Guest** – not logged in.
- **Student** – regular student.
- **PhD Student** – both learner and (potential) teacher.
- **Student Assistant** – both learner and staff.
- **Academic Staff** – teachers / researchers.
- **Administrative Staff** – admins.
- **Super Admin** – has global system access & management.

To reduce repetition:

- **Student-capable** = Student + PhD Student + Student Assistant.
- **Teaching-capable** = Academic Staff + PhD Student + Student Assistant.

---

# High-level sitemap grouped by page priority

### MUST pages

- /auth/login
- /dashboard
- /catalogue

  - /catalogue/courses
  - /catalogue/courses/[courseCode]
  - /catalogue/events
  - /catalogue/events/[id]

- /my-learning

  - /my-learning/registered-courses
  - /my-learning/registered-events

- /teaching

  - /teaching/courses
  - /teaching/events

- /notifications
- /messages

  - /messages/[conversationId]

- /settings/dashboard

### SHOULD pages

- /
- /about
- /help
- /auth/register
- /auth/forgot-password, /auth/reset-password
- /profile
- /settings/account
- /catalogue/alus

  - /catalogue/alus/[aluCode]

- /admin

  - /admin/universities
  - /admin/departments
  - /admin/study-programs
  - /admin/curricular-courses
  - /admin/curricular-courses/[id]
  - /admin/scheduled-courses
  - /admin/scheduled-courses/[id]
  - /admin/alus
  - /admin/alus/[id]
  - /admin/events
  - /admin/users
  - /admin/notifications
  - /admin/localization

### NICE-TO-HAVE pages

- /catalogue/preview
- /calendar
- /my-learning/recommendations
- /my-learning/history
- /thesis-project-board

  - /thesis-project-board/list
  - /thesis-project-board/[id]
  - /thesis-project-board/supervisions

- /admin/recommendations
- /admin/indicators
- /super-admin

  - /super-admin/universities
  - /super-admin/users

---

# MUST pages (detailed)

## /auth/login – Login

**Priority:** MUST
Implements: entry to personalized dashboard.

**Roles with access**

- Guest

**Key features**

- Login form (email/password or institutional SSO).
- Link to registration and password reset.
- Redirect logged-in users to `/dashboard`.

**Key actions**

- Guest: submit credentials, start SSO, go to register / forgot password.
- System: redirect to dashboard on success.

---

## /dashboard – Personal dashboard (widgets)

**Priority:** MUST
Implements: _role-dependent view, mandatory widgets, flexible layout customization_ (all MUST).

**Roles with access**

- Student-capable
- Teaching-capable
- Administrative Staff

**Core features**

- Role-aware dashboard: different widget sets for students, staff, admins.
- Drag-and-drop widget layout (reorder, resize where allowed).
- Mandatory widgets (cannot be removed):

  - For students:

    - **Registered courses & events**
    - **Recommended courses**
    - **System notifications**
    - **Messages from teachers**

  - For academic staff:

    - **Offered courses & events**
    - **Recommended events / teacher courses**
    - **System notifications**

- Optional widgets (can be added/hidden, priority NICE as features): Calendar, Thesis & Project Board, News, Alliance Events.
- Per-widget click-through into detailed pages (catalogue, my-learning, teaching, messages, notifications, admin).

**Key actions**

- Student-capable:

  - View mandatory widgets.
  - Reorder widgets (within constraints).
  - Open course / event / recommendation / message / notification details.

- Teaching-capable:

  - View offered courses/events and recommended events/teacher courses.
  - Reorder widgets; jump into teaching management or conversations.

- Administrative Staff:

  - See admin-oriented widgets (KPIs, shortcuts), adjust layout.

---

## /catalogue – Catalogue hub

**Priority:** MUST
Implements: discovery of cross-border courses/events (core goal).

**Roles with access**

- Guest
- Student-capable
- Teaching-capable
- Administrative Staff

**Core features**

- Single entry point to courses, ALUs, and events.
- Global search bar (title, code).
- Faceted filters: institution, language, level, modality, semester, ECTS.
- Category tabs/filters: Curricular Courses, ALUs, Events.
- “New” highlight flag on recently added items (feature priority NICE).

**Key actions**

- Guest: search, filter, open details (no registration).
- Student-capable: as Guest + see eligibility hints and call-to-action to register or view recommended items.
- Teaching-capable: see where they teach, shortcuts to teaching management.
- Admin: see “Edit in Admin” links into `/admin/*`.

---

## /catalogue/courses – Course catalogue

**Priority:** MUST

**Roles with access**

- Guest
- Student-capable
- Teaching-capable
- Administrative Staff

**Core features**

- List of all curricular courses with search + filters (study level, language, university, study program, ECTS, modality).
- Visual badges for **New** (NICE) and possibly “Recommended” teasers.
- Distinction in UI between _curricular course_ and its concrete _scheduled offerings_.

**Key actions**

- Guest: search, filter, open course detail.
- Student-capable: same + see eligibility and whether already registered this semester.
- Teaching-capable: see markers for courses they teach; jump to `/teaching/courses/[id]`.
- Admin: deep-link to `/admin/courses/[id]`.

---

## /catalogue/courses/[courseCode] – Course detail

**Priority:** MUST

**Roles with access**

- Guest
- Student-capable
- Teaching-capable
- Administrative Staff

**Core features**

- Full course metadata: ECTS, assessment, semester pattern, learning outcomes, description, prerequisites, language, modality.
- Offering institution and eligible study programs.
- Linked ALUs and associated events.
- Section “Scheduled offerings this semester” with registration status.
- Links to external LMS pages where relevant (optional).

**Key actions**

- Guest: view details only.
- Student-capable:

  - Open specific scheduled offering and register (or join waitlist) from there.

- Teaching-capable (instructors):

  - Shortcuts to `/teaching/courses/[id]` to manage schedule, participants, messages.

- Admin: deep-link to `/admin/courses/[id]` for full CRUD.

---

## /catalogue/events – Event catalogue

**Priority:** MUST

**Roles with access**

- Guest
- Student-capable
- Teaching-capable
- Administrative Staff

**Core features**

- List of events (workshops, summer schools, info sessions, alliance events).
- Filters: type, date range, host institution, modality, “New”.
- Basic card info: title, host, date/time, modality, capacity indicator.

**Key actions**

- Guest: view & open event details (no registration).
- Student-capable: view events and register/unregister (respecting deadlines and capacity).
- Teaching-capable: see events they organize; jump to `/teaching/events`.
- Admin: open `/admin/events` for global management.

---

## /catalogue/events/[id] – Event detail

**Priority:** MUST

**Roles with access**

- Guest
- Student-capable
- Teaching-capable
- Administrative Staff

**Core features**

- Detailed description, tags, host institution.
- Schedule & timezone, location or online meeting link.
- Capacity information and registration rules.
- Registration status for the current user (registered, waitlisted, closed).

**Key actions**

- Guest: view details.
- Student-capable: register/unregister, join/leave waitlist (subject to rules).
- Teaching-capable (organizers): edit event, manage registrations, export participants, message participants.
- Admin: open `/admin/events` or `/admin/events/[id]` for overrides.

---

## /my-learning – Student hub

**Priority:** MUST

**Roles with access**

- Student-capable

**Core features**

- Central hub page summarizing current semester, active registrations, quick links to registered courses & events, and recommendations widget.

**Key actions**

- Student-capable: navigate into registered courses/events, history, and recommendations.

---

## /my-learning/registered-courses – Registered courses

**Priority:** MUST

**Roles with access**

- Student-capable

**Core features**

- List of all active/ongoing course registrations (scheduled offerings).
- For each: title, ECTS, semester, instructors, status (ongoing/upcoming), host institution.
- Direct links to LMS and meeting URLs.

**Key actions**

- Student-capable:

  - Open course detail or LMS.
  - Join online sessions.
  - Unregister (when allowed by policy).

---

## /my-learning/registered-events – Registered events

**Priority:** MUST

**Roles with access**

- Student-capable

**Core features**

- List of events where the student is registered or waitlisted.
- Show event type, date/time, host institution, registration status.

**Key actions**

- Student-capable: open event detail; unregister/cancel participation when allowed.

---

## /teaching – Teaching hub

**Priority:** MUST (for staff side of “offered courses and events”)

**Roles with access**

- Teaching-capable

**Core features**

- Overview of teaching obligations: courses, events, and teaching messages.
- Cards/sections for “My Courses” and “My Events”.

**Key actions**

- Teaching-capable: navigate into course and event management, or teaching-focused inbox.

---

## /teaching/courses – My teaching courses

**Priority:** MUST

**Roles with access**

- Teaching-capable

**Core features**

- List of courses where the user is an instructor.
- Per course: registrations count, upcoming session info, basic feedback indicators (if implemented).

**Key actions**

- Teaching-capable: open `/teaching/courses/[id]` for management.

---

## /teaching/events – My teaching events

**Priority:** MUST

**Roles with access**

- Teaching-capable

**Core features**

- List of events organized by the user.
- Key info: date/time, location/modality, registrations count, registration period.

**Key actions**

- Teaching-capable: open event management, adjust details, manage registrations, export participant lists.

---

## /notifications – Notifications center

**Priority:** MUST
Implements: “notifications from system” mandatory widget.

**Roles with access**

- Student-capable
- Teaching-capable
- Administrative Staff

**Core features**

- Full list of notifications (system, course, event, admin).
- Filters: type (maintenance, academic, system), audience, read/unread.
- Links to underlying resources (course, event, admin page).

**Key actions**

- All logged-in users: view, filter, mark read/unread, open linked pages.
- Admin: see admin-only notifications (creation via `/admin/notifications`).

---

## /messages – Inbox

**Priority:** MUST
Implements: “messages from teachers” mandatory widget.

**Roles with access**

- Student-capable
- Teaching-capable
- Administrative Staff (for internal/system threads)

**Core features**

- Unified inbox with conversation list grouped by course/event.
- Unread indicators and basic filters.

**Key actions**

- Student-capable: open conversations with teachers; reply.
- Teaching-capable: message enrolled students; filter by course/event; access from dashboard and `/teaching/messages`.
- Admin: respond to admin/system conversations where applicable.

### /messages/[conversationId] – Conversation detail

**Priority:** MUST

**Roles with access**

- Participants only (any role).

**Core features**

- Full conversation history.
- Message composer (text, attachments if allowed).

**Key actions**

- Participants: send messages, mark as read, review history.

---

## /settings/dashboard – Dashboard layout settings

**Priority:** MUST
Implements: _flexible reordering and customization of elements_ and mandatory/optional widget rules.

**Roles with access**

- All logged-in users

**Core features**

- Visual layout editor for dashboard (widget order, visibility for optional widgets, size where available).
- Enforcement of mandatory widgets by role (cannot be removed).

**Key actions**

- All logged-in:

  - Toggle optional widgets (calendar, thesis board, news, events).
  - Reorder widgets.
  - Reset layout to default.

---

# SHOULD pages (detailed)

## / – Landing page

**Priority:** SHOULD

**Roles with access**

- Guest
- All logged-in (read-only)

**Core features**

- High-level explanation of Across Alliance and eCampus.
- Teaser list of highlighted “New” courses/events (public view).
- Calls-to-action: “Browse catalogue”, “Log in / Register”.

**Key actions**

- Guest: explore info, go to login or catalogue.
- Logged-in: CTAs deep-link to `/dashboard` or `/catalogue`.

---

## /about – About the alliance

**Priority:** SHOULD

**Roles with access**

- Guest
- All logged-in

**Core features**

- Static content: alliance members, mission, alliance map, external links.

**Key actions**

- Everyone: read; follow external links.

---

## /help – Help & FAQ

**Priority:** SHOULD

**Roles with access**

- Guest
- All logged-in

**Core features**

- FAQ on registration, recognition, ECTS, grading, technical support.
- Contact options (support email / form / external helpdesk).
- Possibly role-specific sections (students, staff, admin).

**Key actions**

- Users: search/read help, submit support requests via link/form.

---

## /auth/register – Registration

**Priority:** SHOULD

**Roles with access**

- Guest

**Core features**

- Registration form with name, email, password, and home institution.
- Optional “I’m staff/admin” flags for later role approval.

**Key actions**

- Guest: create account.
- System: send welcome email, show login.

---

## /auth/forgot-password & /auth/reset-password

**Priority:** SHOULD

**Roles with access**

- Guest (initiate reset)
- All roles (complete reset)

**Core features**

- Request reset link by email.
- Reset password form using secure token.

**Key actions**

- User: request reset, set new password.

---

## /profile – User profile

**Priority:** SHOULD

**Roles with access**

- All logged-in

**Core features**

- Basic profile: name, primary email, avatar (optional), preferred language, time zone.
- Display of roles and institution memberships (Student, AcademicStaff, AdministrativeStaff, etc.).

**Key actions**

- User: update name, language, timezone; view their roles/memberships.

---

## /settings/account – Account settings

**Priority:** SHOULD

**Roles with access**

- All logged-in

**Core features**

- Change password, manage active sessions/devices.
- Optional: enable 2FA, update email.
- Notification delivery preferences (email vs in-app).

**Key actions**

- User: manage security and notification preferences; log out other sessions.

---

## /catalogue/alus – ALU catalogue

**Priority:** SHOULD

**Roles with access**

- Guest
- Student-capable
- Teaching-capable
- Administrative Staff

**Core features**

- Listing of Atomic Learning Units (ALUs) with filters by level, language, institution, ALU code.
- Indication of whether an ALU is available as upcoming event.

**Key actions**

- Guest: view and filter.
- Student-capable: view accessible ALUs and see where they can register/add to plan.
- Teaching-capable: view ALUs they teach; jump to `/teaching/alus`.
- Admin: open `/admin/alus`.

### /catalogue/alus/[aluCode] – ALU detail

**Priority:** SHOULD

**Roles with access**

- Same as above

**Core features**

- Description, learning outcomes, teaching/assessment methods, duration, instructors.
- Linked courses/micro-credentials; upcoming offerings if any.

**Key actions**

- Student-capable: “Add to plan” or register to associated event.
- Teaching-capable: edit in `/teaching/alus` or attach ALU to courses.
- Admin: go to `/admin/alus/[id]` for full CRUD.

---

## /admin – Admin hub

**Priority:** SHOULD

**Roles with access**

- Administrative Staff

**Core features**

- Overview widgets: institutions, catalogue health, registrations, basic KPIs.
- Quick links to all admin sub-sections (users, universities, courses, events, indicators, localization).

**Key actions**

- Admin: navigate to specific admin tools; track system health.

---

## /admin/universities – Institution management

**Priority:** SHOULD

**Roles with access**

- Administrative Staff

**Core features**

- List of all universities with search & filters.
- Fields: name, country, logo, status, technical integration details.

**Key actions**

- Admin: create/edit/deactivate institutions; update logos and contact info.

---

## /admin/departments – Department management

**Priority:** SHOULD

**Roles with access**

- Administrative Staff

**Core features**

- Departments per university; mapping UI.

**Key actions**

- Admin: create/edit/delete departments; attach to institutions.

---

## /admin/study-programs – Study program management

**Priority:** SHOULD

**Roles with access**

- Administrative Staff

**Core features**

- List programs (name, degree, department).
- Mapping of courses to programs; configure recommended sets.

**Key actions**

- Admin: create/edit programs; attach/detach courses; update metadata.

---

## /admin/curricular-courses & /admin/curricular-courses/[id]

**Priority:** SHOULD

**Roles with access**

- Administrative Staff

**Core features**

- Management of Curricular Courses (abstract definitions).
- Composed of Atomic Learning Units (ALUs).
- Created and managed by Administrative Staff of the respective university.

**Key actions**

- Admin: create/edit curricular courses; map ALUs; manage metadata (ECTS, language, etc.).

---

## /admin/scheduled-courses & /admin/scheduled-courses/[id]

**Priority:** SHOULD

**Roles with access**

- Administrative Staff

**Core features**

- Management of Scheduled Courses (concrete offerings).
- Scheduled from Curricular Courses (inherits properties).
- Created and managed by Administrative Staff of the respective university.

**Key actions**

- Admin: schedule offerings from curricular courses; assign instructors; manage dates and locations.

---

## /admin/alus & /admin/alus/[id]

**Priority:** SHOULD

**Roles with access**

- Administrative Staff

**Core features**

- Alliance-wide view of all ALUs, enforcing unique ALU codes.
- Detail view for level, language, and linked courses/micro-credentials.

**Key actions**

- Admin: create/edit ALUs; maintain mappings.

---

## /admin/events

**Priority:** SHOULD

**Roles with access**

- Administrative Staff

**Core features**

- Overview of all events, including non-course events.
- Columns: host institution, type, registration period, capacity, status.

**Key actions**

- Admin: create/edit events; define host, schedule, capacity, registration rules; override staff-organised events.

---

## /admin/users

**Priority:** SHOULD

**Roles with access**

- Administrative Staff

**Core features**

- Directory of users with filters by institution, role, status.
- Per-user summary of roles (Student, Academic Staff, Admin Staff, PhD, Student Assistant).

**Key actions**

- Admin:

  - Adjust roles (enforce “teaching requires AcademicStaff/Teaching-capable”).
  - Manage institution memberships.
  - Lock/unlock or disable accounts if needed.

---

## /admin/notifications

**Priority:** SHOULD

**Roles with access**

- Administrative Staff

**Core features**

- Create and schedule system notifications.
- Audience targeting: roles, institutions, programs, etc.
- Preview per role (how it appears on the dashboard/notification center).

**Key actions**

- Admin: create/edit/schedule/cancel notifications.

---

## /admin/localization

**Priority:** SHOULD
Implements: **AI translation + style adherence** (SHOULD).

**Roles with access**

- Administrative Staff / Localization managers

**Core features**

- Manage translation keys and language variants.
- Mark AI-translated vs human-reviewed text.
- Ensure UI branding follows Across style and accessibility constraints.

**Key actions**

- Admin: review/approve translations; trigger AI translation; adjust branding parameters within safe bounds.

---

# NICE-TO-HAVE pages (detailed)

## /catalogue/preview – Public catalogue preview

**Priority:** NICE TO HAVE

**Roles with access**

- Guest

**Core features**

- Public-only subset of course/event catalogue with limited detail to attract new users.

**Key actions**

- Guest: browse preview; go to register/login for full details.

---

## /calendar – Unified calendar

**Priority:** NICE TO HAVE (dashboard widget is optional).

**Roles with access**

- All logged-in

**Core features**

- Combined calendar for registered courses/events, teaching sessions, deadlines, thesis milestones.
- Views: day/week/month; role filters (learning/teaching/admin).
- iCal/ICS export.

**Key actions**

- Students: view timetable; open course/event from calendar.
- Teaching-capable: view teaching schedule; open management pages.
- Admin: monitor institution-wide events (subject to policy).

---

## /my-learning/recommendations – Full recommendations page

**Priority:** NICE TO HAVE (personalized recommendations).

**Roles with access**

- Student-capable

**Core features**

- Larger version of recommendations widget showing courses, events, ALUs, micro-credentials.
- Filters (type, level, semester, language, host institution).
- Explanation “because you took X / are in program Y” for each recommendation.

**Key actions**

- Students: inspect recommendations, open details, register.

---

## /my-learning/history – Learning history

**Priority:** NICE TO HAVE

**Roles with access**

- Student-capable

**Core features**

- Past courses/events with completion status and (if available) grades.
- Simple analytics: accumulated ECTS, institutions attended.

**Key actions**

- Students: review personal learning history; export list if offered.

---

## /thesis-project-board – Thesis & project board (overview)

**Priority:** NICE TO HAVE (listed as additional dashboard element “thesis and project board”).

**Roles with access**

- All logged-in (view adapts by role)

**Core features**

- Marketplace of thesis and project topics (Bachelor/Master, research projects).
- High-level filters and summary cards.

**Key actions**

- Students: browse offers; go to detail page to apply.
- Teaching-capable: see their offers and supervision load.
- Admin: monitor overall activity (read-only).

### /thesis-project-board/list

**Priority:** NICE TO HAVE

**Core features**

- Advanced filter/search by department, supervisor, topic, level.

**Key actions**

- Students: refine search, open offer detail.
- Supervisors: filter to their topics.

### /thesis-project-board/[id] – Offer detail

**Priority:** NICE TO HAVE

**Core features**

- Full topic description, requirements, supervisor info, status.
- For staff: list of applicants.

**Key actions**

- Students: apply/withdraw, message supervisor.
- Supervisors: edit offer, review applicants, assign student, close/open offer.

### /thesis-project-board/supervisions – My supervisions

**Priority:** NICE TO HAVE

**Roles with access**

- Teaching-capable supervisors

**Core features**

- List of topics supervised by the user, with applicants and assigned students.

**Key actions**

- Supervisors: track applicants, accept students, update supervision status.

---

## /admin/recommendations – Recommendation tuning

**Priority:** NICE TO HAVE (tuning of NICE-priority recommendation logic).

**Roles with access**

- Administrative Staff

**Core features**

- Configuration of weights for recommendation engine (past courses, events, study program, home institution).
- Tools to inspect recommendation profiles and “reason strings” for test users.

**Key actions**

- Admin: adjust parameters, test effects, debug highlighting of “New” items.

---

## /admin/indicators – Analytics & impact

**Priority:** NICE TO HAVE

**Roles with access**

- Administrative Staff (possibly selected senior academic staff)

**Core features**

- Definition and viewing of impact indicators (e.g., cross-border registrations, usage, satisfaction).
- Charts and exportable reports.

**Key actions**

- Admin: define/edit indicators; view charts; export data for reporting.

---

## /super-admin – Super Admin Hub

**Priority:** NICE TO HAVE

**Roles with access**

- Super Admin

**Core features**

- Central hub for global system management.
- Access to university creation and user management.

**Key actions**

- Super Admin: navigate to university and user management tools.

### /super-admin/universities – University Management

**Priority:** NICE TO HAVE

**Roles with access**

- Super Admin

**Core features**

- Create, read, update, and delete universities.
- Manage global university settings.

**Key actions**

- Super Admin: create new universities; manage existing ones.

### /super-admin/users – User Management

**Priority:** NICE TO HAVE

**Roles with access**

- Super Admin

**Core features**

- Create, read, update, and delete users across all institutions.
- Manage user roles and permissions globally.

**Key actions**

- Super Admin: create new users; manage user accounts and roles.

---

# Cross-cutting features & priorities (for implementation planning)

These are not separate pages but must be considered for _most or all_ pages:

- **Automatic AI translation of dashboard content – SHOULD**

  - All user-facing pages should support language selection and display translated content when available.

- **Accessibility – SHOULD**

  - All pages should follow accessibility guidelines (contrast, keyboard navigation, ARIA where needed).

- **Default design in Across style – SHOULD**

  - Shared design system, typography, colour palette consistent with Across brand.

- **Optional design & colour customization – NICE TO HAVE**

  - Limited per-user theming options, without breaking accessibility.

- **Highlighting “New” courses/events – NICE TO HAVE**

  - Shown in catalogue, dashboard, and possibly landing page.
