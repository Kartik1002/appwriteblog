// ---------------------------------------------------------------------------
// components/auth/LoginForm.jsx   (was "Login.jsx")
// ---------------------------------------------------------------------------
// The login form. Flow:
//   1. react-hook-form validates the fields
//   2. authService.login() creates an Appwrite session
//   3. we fetch the user, store it in Redux, and go to the home page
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
import { EMAIL_PATTERN } from "./validation.js";

function LoginForm() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [serverError, setServerError] = useState(""); // error coming from Appwrite
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  // Runs only when the form passes validation. `formData` = { email, password }.
  const handleLogin = async (formData) => {
    setServerError("");
    try {
      await authService.login(formData);
      const userData = await authService.getCurrentUser();
      if (userData) {
        // The slice expects { userData } (the old code passed the user directly,
        // so `userData` was stored as undefined).
        dispatch(storeLogin({ userData }));
        navigate("/");
      }
    } catch (error) {
      setServerError(error.message);
    }
  };

  return (
    <div className="flex items-center justify-center w-full">
      <div className="mx-auto w-full max-w-lg bg-gray-100 rounded-xl p-10 border border-black/10">
        <div className="mb-2 flex justify-center">
          <span className="inline-block w-full max-w-25">
            <Logo width="100%" />
          </span>
        </div>
        <h2 className="text-center text-2xl font-bold leading-tight">
          Sign in to your account
        </h2>
        <p className="mt-2 text-center text-base text-black/60">
          Don&apos;t have any account?&nbsp;
          <Link
            to="/signup"
            className="font-medium text-blue-600 transition-all duration-200 hover:underline"
          >
            Sign Up
          </Link>
        </p>

        {serverError && (
          <p className="text-red-600 mt-8 text-center">{serverError}</p>
        )}

        <form onSubmit={handleSubmit(handleLogin)} className="mt-8">
          <div className="space-y-5">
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
              {...register("password", { required: "Password is required" })}
            />
            <Button type="submit" className="w-full">
              Sign in
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default LoginForm;
