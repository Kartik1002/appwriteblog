// ---------------------------------------------------------------------------
// main.jsx  -  ENTRY POINT. This is the first file that runs (see index.html).
// ---------------------------------------------------------------------------
// It plugs two things into React and draws the app inside <div id="root">:
//   * Redux Provider  -> makes the store available to every component
//   * RouterProvider  -> shows the right page for the current URL
//                        (the page list lives in routes/router.jsx)
//
// The old file also rendered <App/> a second time next to the router. That
// copy lived outside the router and crashed on startup, so it was removed.
// ---------------------------------------------------------------------------

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { RouterProvider } from "react-router-dom";
import "./index.css";
import store from "./store/store.js";
import router from "./routes/router.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>,
);
