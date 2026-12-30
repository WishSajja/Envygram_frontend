# Envygram

**Envygram** is a social networking web app: a home feed of image posts you can like and comment on, user profiles with editable details and pictures, follow/unfollow, and real-time one-to-one chat. This repository is the **frontend**, built with React, TypeScript, Vite, and Mantine. It talks to the [Envygram_API](../Envygram_API) backend over HTTP for CRUD operations and SignalR (WebSockets) for live chat messages.

If you're here to run it for the first time, start with [Quick start](#quick-start). If you want to understand how the code is organized, read [How it works](#how-it-works).

## What you can do in the app

| Area | What it does |
|---|---|
| Auth | Sign up, log in, stay signed in across reloads, log out, protected routes redirect to `/login` |
| Feed (`/`) | Scroll posts, share a new post with text and/or an image, like/unlike, open a post to read or write comments, edit or delete your own posts |
| Profile (`/profile`) | See your info card (status, location, workplace), follower/following/post counts, edit your details and upload a profile or cover image, share posts, view your own posts |
| Chat (`/chat`) | Browse and search conversations, start a new chat from the user list, open a conversation to load history, send and receive messages in real time, resize the sidebar, use a mobile-friendly two-pane layout |
| Suggestions | Follow or unfollow other users from the "People / Suggestions" list |

## Tech stack

- **React 19** + **TypeScript** (strict, `noUnusedLocals` enabled)
- **Vite** dev server and build
- **React Router** for routing
- **Mantine** for modals, inputs, and layout primitives, plus Bootstrap and hand-written CSS
- **React Hook Form + Zod** for form state and validation
- **Axios** with a request interceptor that attaches the bearer token
- **@microsoft/signalr** for the chat hub connection
- **Lucide** and **Unicons** for icons

## Prerequisites

- **Node.js 20 or newer** and npm
- The **Envygram_API** backend running and reachable from your browser (you'll need SQL Server and a Cloudinary account for it — see its README)

## Quick start

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

You should see the Envygram login/sign-up screen. Create an account, and you'll land on the home feed.

> **Before the app will work**, the API address and CORS origin must line up. If API calls fail or sign-up errors out, jump to [Connecting to the API](#connecting-to-the-api).

## Connecting to the API

The backend address is currently hardcoded in two files:

| File | Constant | Default |
|---|---|---|
| `src/services/api.ts` | Axios `baseURL` | `http://${window.location.hostname}:80/api` |
| `src/services/chatConnection.ts` | `CHAT_HUB_URL` | `http://${window.location.hostname}:80/hubs/chat` |

That means: **the frontend expects the API on port 80 of the same host that serves the page.** There are two ways to make everything line up:

**Option A — use the defaults (least effort)**

Run the API on port 80 of the same machine (the backend binds `http://0.0.0` which corresponds to port 80). Then open the frontend from an origin the API allows in CORS.

**Option B — point the frontend at your API**

1. In the backend's `Program.cs`, update the CORS policy (`AddCors("ReactApp")`) to allow the origin Vite serves from, e.g. `http://localhost:5173`.
2. In `src/services/api.ts`, change `baseURL` to your API address, e.g. `https://localhost:7048/api`.
3. In `src/services/chatConnection.ts`, change `CHAT_HUB_URL` to e.g. `https://localhost:7048/hubs/chat`.

> **Note:** the repo contains a `.env` file with `ENVYGRAM_API_URL=https://localhost:7048`, but nothing reads it. Vite only exposes variables prefixed with `VITE_` to client code, and the two files above use hardcoded strings instead.

### CORS and HTTPS checklist

If requests fail in the browser console, check these in order:

1. **"blocked by CORS policy"** → add your frontend origin (scheme + host + port, e.g. `http://localhost:5173` or `http://192.168.1.91:5173`) to the backend's `ReactApp` CORS policy.
2. **"Mixed Content"** or connection refused → the page is `https://` but the API URL is `http://` (or vice versa). Use matching schemes.
3. **SignalR won't connect** → make sure `CHAT_HUB_URL` points at the same host/port/scheme as `baseURL`.

## First-run walkthrough

1. `npm run dev` and open the app — you're redirected to `/login`.
2. Click **Sign up**, fill in first/last name, username, password (8+ chars, upper, lower, and a digit), and confirm password.
3. You're taken to the home feed. Use the post composer at the top ("What's happening") to share text and/or an image.
4. Open your profile via **My Profile** in the left card → edit your info with the pencil icon, upload profile/cover images, view your posts.
5. Go back home and follow people from the suggestions list.
6. Click the **Messages** icon in the right sidebar to open `/chat`, then the orange **+** icon in the chat sidebar to start a new conversation with someone. Open two browser windows with different accounts to see messages arrive live.

## How it works

A quick tour for contributors:

### Authentication and session state

- `LoginForm` and `SignUpForm` validate input with Zod, call `loginUser` / `registerUser`, and save the returned tokens via `setTokens()` into `localStorage` (`accessToken`, `refreshToken`).
- Every Axios request automatically gets `Authorization: Bearer <accessToken>` from the interceptor in `src/services/api.ts`.
- On page load, `App.tsx` restores the session: if an access token exists it calls `GET /auth/me`; on success the user object goes into `UserContext`, on failure tokens are cleared and you're sent back to `/login`.
- Protected routes (`/`, `/profile`, `/chat`) check `loggedInUserData` from `UserContext` and redirect to `/login` when it's missing.
- **Note:** refresh tokens are stored but not used automatically — there is no 401 retry/refresh flow yet, so once the access token expires you'll need to log in again.

### Global state (`UserContext`)

`src/context/usercontext.ts` is a single React context holding the logged-in user, follower/following counts, and a `refreshKey` counter. Components that fetch data (`PostSide`, `ProfilePage`, `FollowersCard`, `ProfileCard`, `ChatSidebar`, `ChatPage`) include `refreshKey` in their `useEffect` dependencies, so incrementing it triggers a refetch everywhere. This is simple and works, but it's the main reason the app does more requests than strictly necessary.

### Real-time chat

- `useChatSignalR` (`src/hooks/useChatSignalR.ts`) creates a SignalR connection with `accessTokenFactory` (so the token is sent as the `access_token` query string), registers the `ReceiveMessage` handler, tracks `connectionState`, and reconnects automatically.
- On (re)connection, `ChatPage` joins the selected conversation's group (`JoinConversation`), loads its first page of messages (`getMessages`), and leaves the group when you switch conversations.
- Incoming `ReceiveMessage` events are appended to the current message list, skipping duplicates by message id.
- Sending a message goes through the REST endpoint (`POST /chat/conversations/{id}/sendmessage`); the backend saves it and broadcasts it to the group, and the sender's copy is deduplicated by id.

### Idempotent posts and comments

- When you submit a post, `PostShare` generates a UUID `Idempotency-Key`, stores the pending submission in `sessionStorage`, and sends the header with the request. If the request fails, the stored key lets a retry be safely deduplicated by the backend (which replays the original response instead of creating a duplicate).
- `Comments` does the same per post with `pending-comment-{postId}`.
- The key is removed only after a successful response.

## Project structure

```
src/
├── App.tsx                  # Session restore, routes, route guards, providers
├── main.tsx                 # React root, BrowserRouter, MantineProvider, Bootstrap CSS
├── Components/
│   ├── Post/                # Post card, like toggle, comments modal, edit modal, delete modal
│   ├── PostShare/           # Post composer with image picker and idempotency key
│   ├── PostSide/            # Home feed column (composer + paginated posts)
│   ├── Comments/            # Comment list, create, delete
│   ├── ProfileCard/         # Left card with counts, "My Profile" link
│   ├── InfoCard/            # Profile page card with details, edit, logout
│   ├── ProfileModal/        # Edit-profile form, image dropzones, Zod schema
│   ├── FollowersCard/       # People/suggestions with follow buttons
│   ├── ChatSideBar/         # Conversation list, search, new chat trigger
│   ├── ChatWindow/          # Message list and composer
│   ├── RightSide/           # Navigation icons, share modal, trends
│   └── …                    # LogoSearch, LoadingScreen, NotFound, ShareModal, etc.
├── NewChatModal/            # User picker for starting a conversation
├── context/usercontext.ts   # Logged-in user + refreshKey + follow counts
├── hooks/
│   ├── useChatSignalR.ts    # SignalR connection lifecycle
│   ├── usePosts.ts          # Posts + likes API calls and types
│   ├── useComments.ts       # Comments API calls
│   ├── useFollowers.ts      # Follow + counts API calls
│   ├── useUsers.ts          # GET /user/all
│   └── useMessages.tsx      # Chat REST API calls
├── pages/
│   ├── LoginForm/           # /login
│   ├── SignUpForm/          # /signup
│   ├── home/                # / (3-column home layout)
│   ├── ProfilePage/         # /profile
│   └── Chatpage/            # /chat
├── services/
│   ├── api.ts               # Axios instance + auth header interceptor
│   ├── authTokens.ts        # localStorage token helpers
│   ├── authService.ts       # login / register / logout / me
│   ├── userService.ts       # updateProfile + userDataSchema type
│   ├── chatConnection.ts    # SignalR builder + join/leave/listener helpers
│   └── Chatservice.ts       # Older duplicate chat client (unused; superseded by useMessages)
├── types/ChatTypes.ts       # Conversation / message response types
├── Utils/HelperFucntions.ts # Time formatting
└── img/, assets/            # Static images and bundled assets
```

## Available scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the Vite dev server with hot reload |
| `npm run build` | Type-check (`tsc -b`) and produce a production build in `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint with the TypeScript and React Hooks rulesets |

## Troubleshooting

| Symptom | Likely cause and fix |
|---|---|
| Browser console shows a CORS error | Add your frontend origin to the API's `ReactApp` CORS policy in `Envygram_API/Program.cs` |
| "Network Error" or failed requests right after sign-up | API isn't reachable at the hardcoded URL — check `api.ts` and `chatConnection.ts` point at a running backend |
| Chat shows "SignalR Error" / reconnecting forever | `CHAT_HUB_URL` is wrong, the token expired, or the hub is blocked by CORS/mixed content |
| Sign-up succeeds on the server but you land back on `/login` | The backend's `/auth/register` response shape and the frontend's expectations differ — see the note in `Envygram_API`'s README; logging in afterwards works |
| Like/follow/comment buttons appear to do nothing | Check the browser Network tab — most errors are only `console.error`'d, not shown in the UI |
| `npm run build` fails with TS errors | Unused imports or the stale `src/services/Chatservice.ts` import; run `npx tsc -b` for the exact list |
| Missing profile images | `/default-profile.png` fallback isn't in `public/`; add one or ignore the broken-image icon |

## Related repositories

- **[Envygram_API](../Envygram_API)** — ASP.NET Core 9 backend: Identity bearer auth with roles, EF Core + SQL Server, Cloudinary image handling, idempotent writes, SignalR chat hub, admin API
