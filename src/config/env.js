// ---------------------------------------------------------------------------
// config/env.js
// ---------------------------------------------------------------------------
// ONE place that reads environment variables (from the `.env` file).
// Every other file imports `env` from here instead of touching
// `import.meta.env` directly, so if a variable is renamed you only change it here.
//
// Vite only exposes variables that start with `VITE_`.
// Copy `.env.sample` to `.env` and fill in the values from your Appwrite console.
// ---------------------------------------------------------------------------

const env = {
  appwriteUrl: import.meta.env.VITE_APPWRITE_URL, //  e.g. https://cloud.appwrite.io/v1
  appwriteProjectId: import.meta.env.VITE_PROJECT_ID, // Appwrite project id
  appwriteDatabaseId: import.meta.env.VITE_DATABASE_ID, // database that holds the posts table
  appwriteTableId: import.meta.env.VITE_TABLE_ID, // table (a.k.a. collection) that stores posts
  appwriteBucketId: import.meta.env.VITE_BUCKET_ID, // storage bucket for featured images
  tinymceApiKey: import.meta.env.VITE_TINYMCE_API_KEY, // free key from tiny.cloud (rich text editor)
};

// Fail loudly in the browser console if something is missing.
// (The old code wrapped everything in String(), which silently turned a missing
//  variable into the text "undefined" and made the bug very hard to find.)
const missing = Object.entries(env)
  .filter(([, value]) => !value)
  .map(([key]) => key);

if (missing.length > 0) {
  console.error(
    `[env] Missing environment variables for: ${missing.join(", ")}. ` +
      "Copy .env.sample to .env and fill them in, then restart `npm run dev`.",
  );
}

export default env;
