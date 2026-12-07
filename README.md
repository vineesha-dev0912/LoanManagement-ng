# Loan Management System (Angular)

Angular 14 front-end for a role-based loan management system, with separate areas for administrators, loan officers and customers.

## Features

The app uses lazy-loaded feature modules protected by a role guard (`admin`, `officer`, `customer`). Not every screen is finished; see [Known limitations](#known-limitations).

### Authentication (all roles)
- Login screen that calls the backend and stores the returned user and JWT in `localStorage`.
- HTTP interceptor that adds the `Authorization: Bearer <token>` header to API requests.
- Register screen (customer or officer role) with email, password and password-confirmation validation.
- Profile page (email and role) and a change-password form, both behind an auth guard.
- Role guard that redirects unauthenticated or wrong-role users to the login page.

### Admin
- Dashboard with navigation cards to each admin area.
- Customers list with status badges and Approve / Reject actions.
- Officers list.
- Background verifications list (id, user, status, notes).
- Service methods for assigning background and loan verifications to an officer.
- Routes exist for loan requests, loan verifications, feedback questions and feedback view (placeholder pages, see below).

### Loan officer
- Dashboard linking to assigned loans and verification updates.
- Assigned loans list loaded from the backend.
- Route for updating verifications (placeholder page).

### Customer
- Dashboard linking to apply-loan, loan list, feedback and profile.
- Loan list loaded from the backend.
- Routes for applying for a loan and submitting feedback (placeholder pages).

## Tech Stack

- Angular 14 (`@angular/*` ^14.0.0), Angular CLI ~14.0.0
- TypeScript ~4.7
- RxJS ~7.5
- Angular Router (lazy-loaded modules, guards), Reactive Forms, `HttpClient` with an interceptor
- Karma and Jasmine for unit tests
- Plain SCSS/CSS styling (no UI component library)

## Project Structure

```
src/
  app/
    admin/      Admin module: dashboard, customers, officers, verifications, feedback, admin.service
    auth/       Login, register, profile, change password
    customer/   Customer module: dashboard, apply loan, loan list, feedback, customer.service
    officer/    Officer module: dashboard, assigned loans, update verification, officer.service
    shared/     AuthService, auth and role guards, auth HTTP interceptor
  environments/ environment.ts and environment.prod.ts (API base URL)
```

## Getting Started

### Prerequisites
- Node.js 14.15+, 16.10+ or 18.10+ (the versions supported by Angular 14) and npm
- A running instance of the backend API (not included in this repository)

### Installation

```bash
git clone https://github.com/vineesha-dev0912/LoanManagement-ng.git
cd LoanManagement-ng
npm install
```

### Configure the API URL

Set the backend address in `src/environments/environment.ts`:

```ts
export const environment = {
  production: false,
  apiBaseUrl: 'https://localhost:7271/api'
};
```

For production builds, update `src/environments/environment.prod.ts` the same way.

### Run

```bash
npm start
```

Open http://localhost:4200/. The app reloads when you change a source file.

## Scripts

| Script | Command | Description |
| --- | --- | --- |
| `npm start` | `ng serve` | Start the development server |
| `npm run build` | `ng build` | Production build into `dist/loan-management-system` |
| `npm run watch` | `ng build --watch --configuration development` | Rebuild on changes (development configuration) |
| `npm test` | `ng test` | Run unit tests with Karma and Jasmine |
| `npm run ng` | `ng` | Run any Angular CLI command |

## Backend API

The app expects an HTTP API at `environment.apiBaseUrl` (default `https://localhost:7271/api`) exposing these controllers, as called from the services:

- `Login/{email}/{password}` (GET)
- `User/...` for users by role, approve / reject, assigning verifications and listing background verifications
- `Customer/...` for loans, help and feedback
- `LoanOfficer/...` for assigned loans, loan verifications and help

The backend is not part of this repository.

## Known limitations

- The backend API is not included, so the app cannot be used without a compatible server.
- Several screens are still placeholders: admin loan requests, loan verifications, feedback questions and feedback view; customer apply-loan and feedback; officer update-verification.
- Registration does not call a registration endpoint; it only attempts a backend login with the entered credentials.
- Login sends the email and password in the URL of a GET request, and the token is kept in `localStorage`. This should be changed to a POST request before any real use.
- Loan lists show raw JSON items and some pages use minimal styling.
- Most service methods use `any` types for loan data.
- The login page is titled "Admin Login" although it is used by all roles.
- Unit tests are the Angular CLI defaults and coverage is minimal.
- No screenshots yet.

## Screenshots

_Screenshots coming soon._

## License

Released under the [MIT License](LICENSE).

## Author

Vineesha Albert A

- GitHub: https://github.com/vineesha-dev0912
- LinkedIn: https://www.linkedin.com/in/vineeshaalbert/