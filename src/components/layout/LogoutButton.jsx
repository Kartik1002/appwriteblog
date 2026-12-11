// ---------------------------------------------------------------------------
// components/layout/LogoutButton.jsx
// ---------------------------------------------------------------------------
// Ends the Appwrite session, then clears the user from the Redux store.
// Shown in the Header only while a user is logged in.
// ---------------------------------------------------------------------------

import { useDispatch } from "react-redux";
import authService from "../../services/authService.js";
import { logout } from "../../store/authSlice.js";

function LogoutButton() {
  const dispatch = useDispatch();

  const handleLogout = async () => {
    try {
      await authService.logout(); // 1) tell Appwrite to delete the session
      dispatch(logout()); //         2) update the app state
    } catch (error) {
      console.error("[LogoutButton] logout failed:", error);
    }
  };

  return (
    <button
      className="inline-block px-6 py-2 duration-200 hover:bg-blue-100 rounded-full"
      onClick={handleLogout}
    >
      Logout
    </button>
  );
}

export default LogoutButton;
