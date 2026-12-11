// ---------------------------------------------------------------------------
// components/layout/Container.jsx
// ---------------------------------------------------------------------------
// Centers page content and limits its width so it looks good on wide screens.
// ---------------------------------------------------------------------------

function Container({ children }) {
  return <div className="w-full max-w-7xl mx-auto px-4">{children}</div>;
}

export default Container;
