// ---------------------------------------------------------------------------
// components/layout/Header.jsx
// ---------------------------------------------------------------------------
// Top navigation bar. Which links appear depends on whether the user is logged in:
//   guest      -> Home, Login, Signup
//   logged in  -> Home, All Posts, Add Post, Logout
// ---------------------------------------------------------------------------

import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import Container from "./Container.jsx";
import Logo from "./Logo.jsx";
import LogoutButton from "./LogoutButton.jsx";

function Header() {
  const navigate = useNavigate();
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);

  // `visible` decides whether the link is shown for the current user.
  const navItems = [
    { name: "Home", path: "/", visible: true },
    { name: "Login", path: "/login", visible: !isLoggedIn },
    { name: "Signup", path: "/signup", visible: !isLoggedIn },
    { name: "All Posts", path: "/all-posts", visible: isLoggedIn },
    { name: "Add Post", path: "/add-post", visible: isLoggedIn },
  ];

  return (
    <header className="py-3 shadow bg-gray-500">
      <Container>
        <nav className="flex">
          <div className="mr-4">
            <Link to="/">
              <Logo width="70px" />
            </Link>
          </div>

          <ul className="flex ml-auto">
            {/* The old code mapped over `navItems` with no `item` argument and
                checked `navItems.active`, which crashed the page. */}
            {navItems
              .filter((item) => item.visible)
              .map((item) => (
                <li key={item.name}>
                  <button
                    onClick={() => navigate(item.path)}
                    className="inline-block px-6 py-2 duration-200 hover:bg-blue-100 rounded-full"
                  >
                    {item.name}
                  </button>
                </li>
              ))}

            {isLoggedIn && (
              <li>
                <LogoutButton />
              </li>
            )}
          </ul>
        </nav>
      </Container>
    </header>
  );
}

export default Header;
