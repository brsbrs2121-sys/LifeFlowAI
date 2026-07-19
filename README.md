# LifeFlow AI

LifeFlow AI is a Windows desktop calendar and task management application focused on simple, reliable daily planning.

## Technology Stack

- React
- TypeScript
- Vite
- Electron
- SQLite

## Current Features

- Create, edit, complete, and delete tasks
- Assign dates, times, priorities, categories, and recurrence rules
- View tasks in monthly calendar and task list screens
- Filter tasks by completion status
- Track basic completion statistics
- Persist browser-mode data with local storage
- Run as a Windows desktop application with Electron
- Initialize a local SQLite task database through the Electron main process

## Development

Install dependencies:

```bash
npm install
```

Start Vite and Electron together:

```bash
npm run dev
```

Run the code quality checks:

```bash
npm run lint
```

Create a production web build:

```bash
npm run build
```

Preview the production build in Electron:

```bash
npm run electron:preview
```

Create the Windows NSIS installer:

```bash
npm run package:win
```

## Project Status

The React interface, Electron shell, Windows packaging, and initial SQLite infrastructure are in place. SQLite CRUD integration, Windows notifications, and AI-assisted planning are under development.
