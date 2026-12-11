// ---------------------------------------------------------------------------
// components/ui/Input.jsx
// ---------------------------------------------------------------------------
// Reusable text/email/password/file input with an optional label and error text.
//
// It uses forwardRef so it works with react-hook-form's `register(...)`:
//   <Input label="Email" {...register("email")} />
// ---------------------------------------------------------------------------

import { forwardRef, useId } from "react";

const Input = forwardRef(function Input(
  { label, error, type = "text", className = "", ...props },
  ref,
) {
  // useId gives every input a unique id so the <label> can point at it.
  const id = useId();

  return (
    <div className="w-full">
      {label && (
        // htmlFor must be the variable `id` (the old code used the text "id").
        <label className="inline-block mb-1 pl-1" htmlFor={id}>
          {label}
        </label>
      )}
      <input
        id={id}
        ref={ref}
        type={type}
        className={`px-3 py-2 rounded-lg bg-white text-black outline-none focus:bg-gray-50 duration-200 border border-gray-200 w-full ${className}`}
        {...props}
      />
      {error && <p className="mt-1 pl-1 text-sm text-red-600">{error}</p>}
    </div>
  );
});

export default Input;
