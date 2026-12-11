// ---------------------------------------------------------------------------
// pages/SignupPage.jsx        route: /signup   (guests only)
// ---------------------------------------------------------------------------

import { SignupForm } from "../components";

function SignupPage() {
  return (
    <div className="py-8">
      <SignupForm />
    </div>
  );
}

export default SignupPage;
