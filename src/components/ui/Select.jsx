// ---------------------------------------------------------------------------
// components/ui/Select.jsx
// ---------------------------------------------------------------------------
// Reusable dropdown. `options` is a simple array of strings:
//   <Select label="Status" options={["active", "inactive"]} {...register("status")} />
// ---------------------------------------------------------------------------

import { forwardRef, useId } from "react";

const Select = forwardRef(function Select(
  { options = [], label, className = "", ...props },
  ref,
) {
  const id = useId();

  return (
    <div className="w-full">
      {/* The old code rendered an EMPTY label; now it shows the label text. */}
      {label && (
        <label htmlFor={id} className="inline-block mb-1 pl-1">
          {label}
        </label>
      )}
      <select
        id={id}
        ref={ref}
        className={`px-3 py-2 rounded-lg bg-white text-black outline-none focus:bg-gray-50 duration-200 border border-gray-200 w-full ${className}`}
        {...props}
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
});

export default Select;
