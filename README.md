Envygram — social networking frontend built with React 19, TypeScript, Vite and Mantine.

Features: auth with protected routes, image posts with likes/edit/delete, comments, follows, editable profile with image uploads, real-time SignalR chat with reconnection, responsive/mobile layouts.

Stack: React 19 · TypeScript · Vite · React Router · Mantine · Axios · SignalR · Zod · React Hook Form

Setup

npm install
npm run dev

- Backend must be running (Envygram_API) and reachable at the URL configured in src/services/api.ts and src/services/chatConnection.ts (currently http://<host>:80).
- Start the dev server from an origin allowed by the API's CORS policy.
- Requires Node.js 20+.

Pairs with the Envygram_API repo.
