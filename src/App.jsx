// ---------------------------------------------------------------------------
// App.jsx  -  the page "shell" shared by every route
// ---------------------------------------------------------------------------
// 1. On first load, asks Appwrite "is someone already logged in?" (the session
//    cookie survives page refreshes) and stores the answer in Redux.
// 2. Draws Header + the current page + Footer.
//    The current page is rendered by <Outlet/> (the old file had it commented
//    out, so no page ever appeared).
// ---------------------------------------------------------------------------

import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Outlet } from "react-router-dom";
import authService from "./services/authService.js";
import { login, logout } from "./store/authSlice.js";
import { Footer, Header } from "./components";

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const dispatch = useDispatch();

  useEffect(() => {
    authService
      .getCurrentUser() // resolves to the user, or null for guests
      .then((userData) => {
        if (userData) dispatch(login({ userData }));
        else dispatch(logout());
      })
      .finally(() => setIsLoading(false));
  }, [dispatch]);

  // Wait for the session check so protected pages don't wrongly redirect.
  if (isLoading) return <div>Loading...</div>;

  return (
    <div className="min-h-screen flex flex-wrap content-between bg-gray-400">
      <div className="w-full block">
        <Header />
        <main>
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;
