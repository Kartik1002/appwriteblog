// ---------------------------------------------------------------------------
// pages/LoginPage.jsx         route: /login   (guests only)
// ---------------------------------------------------------------------------

import { LoginForm } from "../components";

function LoginPage() {
  return (
    <div className="py-8">
      {/* Component names must start with a capital letter in JSX. The old file
          used <loginComponent/>, which React treats as an HTML tag, so nothing showed. */}
      <LoginForm />
    </div>
  );
}

export default LoginPage;
