# RueTech Release Helper

An interactive web application to streamline the RueTech release process, providing step-by-step checklists, dynamic Slack message templates, and quick links to essential tools.

## Features

- **Interactive Checklists**: Covers Production, Migrations, and Pre-prod deployment flows.
- **Slack Message Helpers**: Automatically formats messages with PR links and version numbers for easy copy-pasting.
- **Deep Linking**: Direct links to GitHub Release creation and Jenkins jobs.
- **Visual Progress**: Keep track of completed steps during the deployment window.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [npm](https://www.npmjs.com/)

### Installation

1. Clone the repository (if applicable) or navigate to the project directory.
2. Install dependencies:

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

### Production Build

To create a production-ready build:

```bash
npm run build
```

The output will be in the `dist/` directory. You can preview the production build locally:

```bash
npm run preview
```

## Tech Stack

- **Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite 8](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)

## Deployment Process Guidelines

The app is built based on the RueTech release documentation:
- One change, one deploy.
- Tag format: `vYYYY.MM.DD.N`.
- Windows: 9am–4pm M–Th, 9am–12pm Fri.
- Fleets: `orca` (Pre-prod), `goat` (Prod).
