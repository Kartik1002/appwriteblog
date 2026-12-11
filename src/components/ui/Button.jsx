// ---------------------------------------------------------------------------
// components/ui/Button.jsx
// ---------------------------------------------------------------------------
// Reusable button. Usage:
//   <Button>Save</Button>
//   <Button type="submit" bgColor="bg-green-500" className="w-full">Go</Button>
// Any extra props (onClick, disabled ...) are passed to the real <button>.
// ---------------------------------------------------------------------------

function Button({
  children,
  type = "button",
  bgColor = "bg-blue-600",
  textColor = "text-white",
  className = "",
  ...props
}) {
  return (
    // `type` must be passed on. The old code accepted it but never applied it.
    <button
      type={type}
      className={`px-4 py-2 rounded-lg disabled:opacity-60 ${bgColor} ${textColor} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
