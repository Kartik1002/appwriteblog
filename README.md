# Blogger

A small blogging app. Users can sign up, log in, write posts with a rich-text
editor and a featured image, and edit or delete their own posts.

**Stack:** React 19 · Vite · Redux Toolkit · React Router · React Hook Form ·
Tailwind CSS 4 · Appwrite (auth + database + file storage) · TinyMCE (editor)

---

## 1. Run it

```bash
npm install
cp .env.sample .env      # then fill in the values (see below)
npm run dev              # http://localhost:5173
```

Other commands: `npm run build` (production build), `npm run lint`.

### Appwrite setup (one time)
1. Create a project in the Appwrite console, add a **Web platform** for `localhost`.
2. Create a **database** and a **table** with these columns:

   | column          | type    | required |
   |-----------------|---------|----------|
   | `title`         | string  | yes      |
   | `content`       | string (large, e.g. 100000) | yes |
   | `featuredImage` | string  | yes      |
   | `status`        | string  | yes      |
   | `userId`        | string  | yes      |

   Give the table permissions: *Any* can read, *Users* can create/update/delete.
3. Create a **storage bucket** (same style of permissions) for the images.
4. Put the ids in `.env`. Get a free key from https://www.tiny.cloud for the editor.

---

## 2. Folder map (read in this order)

```
src/
├── main.jsx                  1. ENTRY POINT - mounts Redux + Router
├── routes/router.jsx         2. URL -> page map (+ who may open each page)
├── App.jsx                   3. Layout shell: checks login on startup, Header/Outlet/Footer
│
├── config/env.js             Reads .env variables in ONE place
├── services/                 ALL talking to Appwrite lives here (never in components)
│   ├── authService.js          sign up / log in / log out / current user
│   └── postService.js          posts (database) + featured images (storage)
├── store/                    Redux: "who is logged in" shared by the whole app
│   ├── store.js
│   └── authSlice.js
├── utils/slugify.js          "Hello World!" -> "hello-world"
│
├── pages/                    One file per URL
│   ├── HomePage.jsx            /                 all active posts
│   ├── LoginPage.jsx           /login
│   ├── SignupPage.jsx          /signup
│   ├── AllPostsPage.jsx        /all-posts        every post incl. drafts
│   ├── AddPostPage.jsx         /add-post
│   ├── EditPostPage.jsx        /edit-post/:slug
│   └── PostPage.jsx            /post/:slug       one post (+ Edit/Delete for author)
│
└── components/               Reusable building blocks (pages are made of these)
    ├── layout/   Header, Footer, Container, Logo, LogoutButton
    ├── ui/       Button, Input, Select
    ├── auth/     LoginForm, SignupForm, ProtectedRoute, validation
    ├── posts/    PostCard, PostForm, RichTextEditor
    └── index.js              shortcut: import { Button } from "../components"
```

### How the pieces connect
```
User clicks / types
      │
   pages/*  ──uses──▶  components/*  ──calls──▶  services/*  ──▶  Appwrite
      ▲                     │
      └──── reads/updates ──┴──▶  store/ (Redux: isLoggedIn, userData)
```

**Startup:** `main.jsx` → router → `App.jsx` asks Appwrite "is there a session?"
→ saves the answer in Redux → the matching page is drawn inside `<Outlet/>`.

**Create a post:** `PostForm` → upload image (`postService.uploadFile`) →
create row (`postService.createPost`, row id = slug) → go to `/post/<slug>`.

---

## 3. File renames (old → new)

| Old | New |
|-----|-----|
| `appwrite/auth.js` | `services/authService.js` |
| `appwrite/post.js` | `services/postService.js` |
| `config/config.js` | `config/env.js` |
| `feature/authSlice.js` | `store/authSlice.js` |
| `feature/postSlice.js` (empty) | removed |
| `components/AuthLayout.jsx` | `components/auth/ProtectedRoute.jsx` |
| `components/Login.jsx` / `Signup.jsx` | `components/auth/LoginForm.jsx` / `SignupForm.jsx` |
| `components/RTE.jsx` | `components/posts/RichTextEditor.jsx` |
| `components/Header/LogoutBtn.jsx` | `components/layout/LogoutButton.jsx` |
| `pages/AllPost.jsx`, `SignUp.jsx`, `Post.jsx`, `Home.jsx` ... | `AllPostsPage`, `SignupPage`, `PostPage`, `HomePage` ... |
| route table inside `main.jsx` | `routes/router.jsx` |

Function renames: `getFilePreview` → `getFilePreviewUrl`, `LogoutBtn` → `LogoutButton`,
`Protected` → `ProtectedRoute` (prop `authentication` → `requireAuth`),
Redux field `status` → `isLoggedIn`, `RTE` → `RichTextEditor`.

---

## 4. Bugs that were fixed

**App crashed on startup**
- `main.jsx` rendered `<App/>` a second time *outside* the router → Header's router hooks crashed. Removed.
- `App.jsx` had `<Outlet/>` commented out, so no page ever showed.
- `store.js` had an invalid `import {} from ''` and no reducers.
- `authSlice.js` used `reducer:` instead of `reducers:` → `login`/`logout` didn't exist.
- `Header.jsx`: `Link` not imported, `.map(() => navItems.active ...)` used an undefined `item`, class `rounded full`.
- `LogoutBtn.jsx`: import typo `useDipatch`.
- `Signup.jsx`: `Link` not imported.
- `pages/Login.jsx`: `<loginComponent/>` (lowercase = HTML tag) rendered nothing.
- `PostForm.jsx` returned an empty `<div>`, used `useCallback` without importing it, read `state.user` (should be `state.auth`), referenced an undefined `file`, called a misspelled `cretePost`, and had the create logic nested inside the *else* of the update logic. Rewritten.

**Data / Appwrite bugs**
- `post.js`: `setEndPoint` → `setEndpoint`; every `catch (err)` logged an undefined `error`; `getPost` returned `true` instead of the post; `this.bucket` doesn't exist (→ `this.storage`); `getPosts` used a config key that didn't exist; export typo (`serrvice` vs `service`).
- `config.js` wrapped values in `String()`, so a missing variable silently became the text `"undefined"`.
- Slug regex was inverted (`/^[a-zA-Z\d\s]+/` replaced the *good* characters), and slugs were never limited to Appwrite's 36-character id limit.
- Login/Signup dispatched the user in the wrong shape, so `userData` was stored as `undefined` (breaking `isAuthor` and `userId`).
- `EditPost` started with `useState([])` (truthy) so the form opened as an "existing post" with junk.
- `AllPost` fetched during render (infinite loop) and its `.map` never returned JSX; `PostCard` props didn't match how it was called.
- `Home` had an undefined `input` in its `useEffect` dependency list.

**UI / quality**
- `Input` label used `htmlFor="id"` (text) instead of the variable; `Select` rendered an empty label; `Button` ignored its `type` prop.
- Email regex rejected valid addresses like `name@company.info`.
- Password min length (8, an Appwrite rule) is now validated with a clear message.
- Circular imports (components importing the barrel that imports them) removed.

**Security**
- Post HTML is now sanitized with **DOMPurify** before rendering (stored XSS fix).

**Small additions you may notice**
- `VITE_TINYMCE_API_KEY` env var (TinyMCE is read-only without a key).
- Posts use Appwrite's `TablesDB` API (the `Databases` API is deprecated and your env already says "TableId").
- Post body styling (`.post-content`) so headings/lists look right.
- Removed unused Vite template leftovers (`App.css`, sample images, `icons.svg`).
