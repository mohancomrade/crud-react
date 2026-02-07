# Extensible React CRUD Application

A simple, extensible CRUD application built with React, Vite, TypeScript, Tailwind CSS, and PrimeReact.

## Features
- **Create, Read, Update, Delete** user records.
- **Form Validation**: Required fields and pattern matching (email, phone).
- **Responsive Design**: Works on mobile and desktop.
- **Extensible Architecture**: Add new fields via configuration without changing UI code.
- **Mock API**: Uses `localStorage` to simulate a backend with network latency.

## Setup Instructions

1.  **Clone the repository**:
    ```bash
    git clone <repository-url>
    cd crud
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Run locally**:
    ```bash
    npm run dev
    ```
    The app will be available at `http://localhost:5173` (or similar).

4.  **Build for production**:
    ```bash
    npm run build
    ```

## Extensibility (Adding New Fields)

The application is designed to be config-driven. To add a new field (e.g., "City"), simply modify `src/config/formFields.ts`:

```typescript
// src/config/formFields.ts
export const formFields: FieldConfig[] = [
    // ... existing fields
    {
        name: 'city',
        label: 'City',
        type: 'text',
        required: false,
        placeholder: 'Enter your city'
    }
];
```

No other changes are required in the React components. The `UserFormModal` and `UserList` components automatically adapt to the configuration.

## Core Technologies
- **Vite**: Fast build tool and dev server.
- **React**: UI library.
- **TypeScript**: Type safety.
- **Tailwind CSS**: Utility-first styling.
- **PrimeReact**: UI component library (Dialog, Toast, etc.).

## Mock API & Assumptions
- **Dummy API**: The application fetches initial user data from `https://dummyjson.com/users` to provide realistic sample data.
- **Session Persistence**: Since `dummyjson.com` is a mock API and does not actually save changes to its server, the application uses a **local memory cache** to simulate persistence. 
  - When you add, edit, or delete a user, the API is called (for realism), but the changes are stored locally in the session.
  - **Note**: Refreshing the page will reset the data to the initial fetch from `dummyjson.com`.
- **ID Generation**: `crypto.randomUUID()` is used to generate unique IDs for locally created users.

## Extensibility (Adding New Fields)
The application is architected to be **configuration-driven**. Validations and UI rendering for forms and tables are centrally managed.

**To add a new field (e.g., "Date of Birth"):**

1. Open `src/config/formFields.ts`.
2. Add a new object to the `formFields` array:
   ```typescript
   {
       name: 'dob',
       label: 'Date of Birth',
       type: 'date',
       required: true,
       errorMessage: 'Date of Birth is required'
   }
   ```
3. That's it! The **Table** (UserList) and **Form** (UserFormModal) will automatically render the new field with appropriate validation.

## Deployment
This application can be easily deployed to Vercel or Netlify.

### Deploy on Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in the project root.
3. Follow the prompts.
