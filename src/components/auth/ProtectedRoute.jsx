// ---------------------------------------------------------------------------
// components/auth/ProtectedRoute.jsx   (was "AuthLayout.jsx")
// ---------------------------------------------------------------------------
// Wraps a page and decides who may see it. Used in routes/router.jsx:
//
//   <ProtectedRoute requireAuth={true}>  <AddPostPage/>  </ProtectedRoute>
//        -> only LOGGED-IN users; guests are sent to /login
//
//   <ProtectedRoute requireAuth={false}> <LoginPage/>    </ProtectedRoute>
//        -> only GUESTS; logged-in users are sent to the home page
//
// App.jsx waits until the session check has finished before rendering any
// page, so `isLoggedIn` is already correct when this component runs.
// ---------------------------------------------------------------------------

import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, requireAuth = true }) {
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);

  if (requireAuth && !isLoggedIn) return <Navigate to="/login" replace />;
  if (!requireAuth && isLoggedIn) return <Navigate to="/" replace />;

  return children;
}

export default ProtectedRoute;
