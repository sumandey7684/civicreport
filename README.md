# Civic Pulse

Civic Pulse is a personal web application that explores clean and green initiatives in Jharkhand. It provides a platform where users can follow environmental projects, track their progress, and access sustainability resources.

## Features

- **Modern UI:** Responsive interface built with shadcn/ui and Tailwind CSS.
- **Type Safety:** Written in TypeScript for maintainability and early error detection.
- **Fast Development:** Powered by Vite for quick builds and hot module replacement.
- **Environmental Project Tracking:** Monitor clean and green initiatives across the state.
- **Resource Hub:** Access information on sustainable practices and technologies.
- **Citizen Engagement:** Participate in environmental projects and submit feedback.

## Technology Stack

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-000000?style=for-the-badge&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)
![React Query](https://img.shields.io/badge/React_Query-FF4154?style=for-the-badge&logo=reactquery&logoColor=white)
![React Hook Form](https://img.shields.io/badge/React_Hook_Form-EC5990?style=for-the-badge&logo=reacthookform&logoColor=white)
![Zod](https://img.shields.io/badge/Zod-3E67B1?style=for-the-badge&logo=zod&logoColor=white)

## Prerequisites

- Node.js 18 or later with npm, or Bun
- A Supabase project with its URL and anon key

## Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/swaraj06643/civic-report.git
   cd civic-report
   ```

2. Install dependencies:

   ```bash
   pnpm --dir frontend install
   pnpm --dir backend install
   ```

3. Configure environment variables:

   - Frontend: create `frontend/.env` (see `frontend/.env.example`):

   ```env
   VITE_API_URL=http://localhost:4000
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

   - Backend: create `backend/.env` (see `backend/.env.example`) and place `backend/key.json` locally if using Google Cloud Vision.

   Do not commit `.env` or `key.json`.

4. Start the development servers from the repository root:

   ```bash
   pnpm run dev           # Frontend (Vite, port 8080)
   pnpm run server:start  # Backend (Node, port 4000)
   ```

5. Open `http://localhost:8080` in your browser.

## Project Structure

```
civic-report/
├── frontend/
│   ├── public/              Static assets & translations
│   ├── src/
│   │   ├── components/      Reusable UI components
│   │   ├── hooks/           Custom React hooks
│   │   ├── integrations/    External service integrations
│   │   ├── lib/             Utilities and helpers
│   │   ├── pages/           Application pages
│   │   ├── App.tsx          Root application component
│   │   └── main.tsx         Application entry point
│   ├── components.json      shadcn/ui configuration
│   ├── tailwind.config.ts   Tailwind CSS configuration
│   ├── vite.config.ts       Vite configuration
│   └── package.json         Frontend dependencies and scripts
├── backend/
│   ├── auth-server.js       Active API entry point
│   ├── db.js                Database connection
│   ├── run-schema.js        Schema runner
│   ├── sql/                 PostgreSQL schema files
│   ├── supabase/            Supabase configuration and migrations
│   ├── scripts/             Standalone backend scripts
│   └── package.json         Backend dependencies and scripts
└── package.json             Root orchestration scripts
```

## Contributing

1. Fork the repository.
2. Create a feature branch: `git checkout -b feature/your-feature`.
3. Commit your changes with clear, concise messages.
4. Push the branch to your fork.
5. Open a pull request.

Follow the existing code style and keep changes aligned with the project's clean and green focus.

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
