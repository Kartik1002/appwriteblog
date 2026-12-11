// ---------------------------------------------------------------------------
// components/auth/SignupForm.jsx   (was "Signup.jsx")
// ---------------------------------------------------------------------------
// The registration form. Flow:
//   1. validate the fields
//   2. authService.createAccount() creates the user AND logs them in
//   3. fetch the user, store it in Redux, go to the home page
// ---------------------------------------------------------------------------

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form";
import authService from "../../services/authService.js";
import { login as storeLogin } from "../../store/authSlice.js";
import Button from "../ui/Button.jsx";
import Input from "../ui/Input.jsx";
import Logo from "../layout/Logo.jsx";
import { EMAIL_PATTERN, MIN_PASSWORD_LENGTH } from "./validation.js";

function SignupForm() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [serverError, setServerError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  // `formData` = { name, email, password }
  const handleSignup = async (formData) => {
    setServerError("");
    try {
      await authService.createAccount(formData); // creates the account + session
      const userData = await authService.getCurrentUser();
      if (userData) {
        dispatch(storeLogin({ userData }));
        navigate("/");
      }
    } catch (error) {
      setServerError(error.message);
    }
  };

  return (
    <div className="flex items-center justify-center">
      <div className="mx-auto w-full max-w-lg bg-gray-100 rounded-xl p-10 border border-black/10">
        <div className="mb-2 flex justify-center">
          <span className="inline-block w-full max-w-25">
            <Logo width="100%" />
          </span>
        </div>
        <h2 className="text-center text-2xl font-bold leading-tight">
          Sign up to create account
        </h2>
        <p className="mt-2 text-center text-base text-black/60">
          Already have an account?&nbsp;
          {/* `Link` was never imported in the old file, which crashed this page. */}
          <Link
            to="/login"
            className="font-medium text-blue-600 transition-all duration-200 hover:underline"
          >
            Sign In
          </Link>
        </p>

        {serverError && (
          <p className="text-red-600 mt-8 text-center">{serverError}</p>
        )}

        <form onSubmit={handleSubmit(handleSignup)} className="mt-8">
          <div className="space-y-5">
            <Input
              label="Full Name: "
              placeholder="Enter your full name"
              error={errors.name?.message}
              {...register("name", { required: "Name is required" })}
            />
            <Input
              label="Email: "
              type="email"
              placeholder="Enter your email"
              error={errors.email?.message}
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: EMAIL_PATTERN,
                  message: "Email address must be a valid address",
                },
              })}
            />
            <Input
              label="Password: "
              type="password"
              placeholder="Enter your password"
              error={errors.password?.message}
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: MIN_PASSWORD_LENGTH,
                  message: `Password must be at least ${MIN_PASSWORD_LENGTH} characters`,
                },
              })}
            />
            <Button type="submit" className="w-full">
              Create Account
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default SignupForm;
