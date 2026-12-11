// ---------------------------------------------------------------------------
// utils/slugify.js
// ---------------------------------------------------------------------------
// Turns a post title into a URL-friendly "slug":
//     "Hello, World! My 1st Post"  ->  "hello-world-my-1st-post"
//
// The slug is also used as the Appwrite row id, and Appwrite ids:
//   * may only contain a-z, A-Z, 0-9, and . - _
//   * must NOT start with a special character
//   * can be at most 36 characters long
// so we clean the text and cut it to MAX_SLUG_LENGTH.
// ---------------------------------------------------------------------------

const MAX_SLUG_LENGTH = 36;

export default function slugify(text) {
  if (!text || typeof text !== "string") return "";

  return text
    .trim()
    .toLowerCase()
    .replace(/[^a-z\d\s-]+/g, "") // drop everything except letters, digits, spaces, "-"
    .replace(/\s+/g, "-") // spaces -> "-"
    .replace(/-+/g, "-") // collapse repeated "-"
    .replace(/^-+/, "") // no "-" at the start (Appwrite does not allow it)
    .slice(0, MAX_SLUG_LENGTH)
    .replace(/-+$/, ""); // no "-" at the end (can appear after cutting)
}
