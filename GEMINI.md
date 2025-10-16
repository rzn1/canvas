# GEMINI.md

## Project Overview

This project is a collaborative real-time pixel art application, similar to Reddit's r/place. It is built with Nuxt.js 3 and utilizes Firebase for its real-time database capabilities. The frontend is built with Vue.js 3 and styled with Tailwind CSS and Nuxt UI.

The core of the application is a large canvas where users can place colored tiles. The state of the canvas is synchronized across all clients in real-time using Firebase Firestore. To prevent spamming, there is a cooldown mechanism that is enforced on the server-side based on the user's IP address.

### Key Technologies

*   **Framework:** [Nuxt.js 3](https://nuxt.com/)
*   **UI Library:** [Vue.js 3](https://vuejs.org/)
*   **Styling:** [Tailwind CSS](https://tailwindcss.com/), [Nuxt UI](https://ui.nuxt.com/)
*   **Real-time Database:** [Firebase Firestore](https://firebase.google.com/docs/firestore)
*   **Canvas Pan & Zoom:** [@wgr-sa/nuxt-panzoom](https://github.com/wgr-sa/nuxt-panzoom)
*   **Sound Effects:** [@vueuse/sound](https://vueuse.org/sound/)
*   **Date/Time:** [dayjs-nuxt](https://github.com/dayjs/dayjs)

### Architecture

The application is structured as a standard Nuxt.js project.

*   **`components/`**: Contains the Vue components, with `Canvas.vue` being the most significant, managing the canvas, drawing, and user interactions.
*   **`composables/`**: Contains the application's core logic. `useManager.ts` handles user state and cooldowns, while `useFire.ts` encapsulates the Firebase interactions.
*   **`server/api/`**: Contains the server-side API endpoints for managing cooldowns.
*   **`types/`**: Contains the TypeScript interfaces for the application's data structures.
*   **`assets/`**: Contains static assets like fonts and CSS.
*   **`public/`**: Contains public assets like the favicon and sounds.

## Building and Running

### Setup

Install the dependencies:

```bash
# npm
npm install
```

### Development

Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev
```

### Production

Build the application for production:

```bash
# npm
npm run build
```

Locally preview production build:

```bash
# npm
npm run preview
```

## Development Conventions

*   **State Management:** The application uses Nuxt's `useState` for local and shared state management.
*   **API:** Server-side logic is handled by Nuxt's serverless functions in the `server/api` directory.
*   **Firebase:** The `useFire.ts` composable should be used for all interactions with Firebase Firestore.
*   **Styling:** The application uses Tailwind CSS for utility-first styling, with some components from Nuxt UI.
*   **Types:** All data structures should have corresponding TypeScript interfaces in the `types/` directory.
