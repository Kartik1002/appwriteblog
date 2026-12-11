// ---------------------------------------------------------------------------
// routes/router.jsx
// ---------------------------------------------------------------------------
// The URL -> page map of the whole app.
//
// <App/> is the "layout" route (header + footer). Its `children` are rendered
// where <Outlet/> sits inside App.jsx.
//
//   URL                  Page             Who can open it
//   /                    HomePage         everyone
//   /login               LoginPage        guests only
//   /signup              SignupPage       guests only
//   /all-posts           AllPostsPage     logged-in only
//   /add-post            AddPostPage      logged-in only
//   /edit-post/:slug     EditPostPage     logged-in only
//   /post/:slug          PostPage         everyone
// ---------------------------------------------------------------------------

import { createBrowserRouter } from "react-router-dom";
import App from "../App.jsx";
import { ProtectedRoute } from "../components";
import HomePage from "../pages/HomePage.jsx";
import LoginPage from "../pages/LoginPage.jsx";
import SignupPage from "../pages/SignupPage.jsx";
import AllPostsPage from "../pages/AllPostsPage.jsx";
import AddPostPage from "../pages/AddPostPage.jsx";
import EditPostPage from "../pages/EditPostPage.jsx";
import PostPage from "../pages/PostPage.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <HomePage /> },
      {
        path: "login",
        element: (
          <ProtectedRoute requireAuth={false}>
            <LoginPage />
          </ProtectedRoute>
        ),
      },
      {
        path: "signup",
        element: (
          <ProtectedRoute requireAuth={false}>
            <SignupPage />
          </ProtectedRoute>
        ),
      },
      {
        path: "all-posts",
        element: (
          <ProtectedRoute requireAuth>
            <AllPostsPage />
          </ProtectedRoute>
        ),
      },
      {
        path: "add-post",
        element: (
          <ProtectedRoute requireAuth>
            <AddPostPage />
          </ProtectedRoute>
        ),
      },
      {
        path: "edit-post/:slug",
        element: (
          <ProtectedRoute requireAuth>
            <EditPostPage />
          </ProtectedRoute>
        ),
      },
      { path: "post/:slug", element: <PostPage /> },
    ],
  },
]);

export default router;
