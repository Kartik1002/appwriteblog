// ---------------------------------------------------------------------------
// components/index.js  -  "barrel" file
// ---------------------------------------------------------------------------
// Lets pages import several components in one line:
//     import { Container, PostCard } from "../components";
//
// Only PAGES should import from here. Components inside this folder import each
// other by their real file path, which avoids circular imports (the old code had
// components importing the barrel that imports them).
// ---------------------------------------------------------------------------

// layout
export { default as Header } from "./layout/Header.jsx";
export { default as Footer } from "./layout/Footer.jsx";
export { default as Container } from "./layout/Container.jsx";
export { default as Logo } from "./layout/Logo.jsx";
export { default as LogoutButton } from "./layout/LogoutButton.jsx";

// reusable UI pieces
export { default as Button } from "./ui/Button.jsx";
export { default as Input } from "./ui/Input.jsx";
export { default as Select } from "./ui/Select.jsx";

// auth
export { default as LoginForm } from "./auth/LoginForm.jsx";
export { default as SignupForm } from "./auth/SignupForm.jsx";
export { default as ProtectedRoute } from "./auth/ProtectedRoute.jsx";

// posts
export { default as PostCard } from "./posts/PostCard.jsx";
export { default as PostForm } from "./posts/PostForm.jsx";
export { default as RichTextEditor } from "./posts/RichTextEditor.jsx";
