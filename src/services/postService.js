// ---------------------------------------------------------------------------
// services/postService.js
// ---------------------------------------------------------------------------
// Everything related to BLOG POSTS and their IMAGES.
//   * Posts   -> stored as rows in an Appwrite table      (TablesDB)
//   * Images  -> stored as files in an Appwrite bucket    (Storage)
//
// Error-handling convention used in this file:
//   * READ methods (getPost, getPosts)  -> never throw; return `null` / `[]` on failure.
//   * WRITE methods (create/update/delete/upload) -> throw, so the form that called
//     them can show a proper error message to the user.
//
// The post's URL "slug" is also used as its row id, so a post's id is its slug.
// ---------------------------------------------------------------------------

import { Client, ID, Query, Storage, TablesDB } from "appwrite";
import env from "../config/env.js";

class PostService {
  constructor() {
    this.client = new Client()
      .setEndpoint(env.appwriteUrl) // NOTE: the method is `setEndpoint` (the old code had `setEndPoint`)
      .setProject(env.appwriteProjectId);

    this.tables = new TablesDB(this.client); // database rows (posts)
    this.storage = new Storage(this.client); // file storage (featured images)
  }

  // ============================== POSTS ====================================

  /**
   * Create a post. `slug` becomes the row id (max 36 chars, see utils/slugify.js).
   * Throws if the slug already exists or the request fails.
   */
  async createPost({ title, slug, content, featuredImage, status, userId }) {
    return this.tables.createRow({
      databaseId: env.appwriteDatabaseId,
      tableId: env.appwriteTableId,
      rowId: slug,
      data: { title, content, featuredImage, status, userId },
    });
  }

  /** Update an existing post. `slug` is the id of the post to change. */
  async updatePost(slug, { title, content, featuredImage, status }) {
    return this.tables.updateRow({
      databaseId: env.appwriteDatabaseId,
      tableId: env.appwriteTableId,
      rowId: slug,
      data: { title, content, featuredImage, status },
    });
  }

  /** Delete a post. Returns true on success, false on failure. */
  async deletePost(slug) {
    try {
      await this.tables.deleteRow({
        databaseId: env.appwriteDatabaseId,
        tableId: env.appwriteTableId,
        rowId: slug,
      });
      return true;
    } catch (error) {
      console.error("[postService] deletePost failed:", error);
      return false;
    }
  }

  /** Fetch ONE post by slug. Returns the post, or `null` if not found. */
  async getPost(slug) {
    try {
      return await this.tables.getRow({
        databaseId: env.appwriteDatabaseId,
        tableId: env.appwriteTableId,
        rowId: slug,
      });
    } catch (error) {
      console.error("[postService] getPost failed:", error);
      return null;
    }
  }

  /**
   * Fetch a list of posts. Returns an ARRAY of posts (empty array on failure).
   * By default only posts with status "active" are returned, newest first.
   * Pass your own `queries` array to change that (pass [] for "everything").
   */
  async getPosts(
    queries = [Query.equal("status", "active"), Query.orderDesc("$createdAt")],
  ) {
    try {
      const result = await this.tables.listRows({
        databaseId: env.appwriteDatabaseId,
        tableId: env.appwriteTableId, // the old code used a config key that did not exist
        queries,
      });
      return result.rows;
    } catch (error) {
      console.error("[postService] getPosts failed:", error);
      return [];
    }
  }

  // ============================== IMAGES ===================================

  /** Upload an image File to the bucket. Returns the stored file (use `.$id`). */
  async uploadFile(file) {
    return this.storage.createFile({
      bucketId: env.appwriteBucketId,
      fileId: ID.unique(),
      file,
    });
  }

  /** Delete an image from the bucket. Returns true/false. */
  async deleteFile(fileId) {
    try {
      await this.storage.deleteFile({
        bucketId: env.appwriteBucketId,
        fileId,
      });
      return true;
    } catch (error) {
      console.error("[postService] deleteFile failed:", error);
      return false;
    }
  }

  /** Build the URL of an image so it can be used in <img src="...">. */
  getFilePreviewUrl(fileId) {
    return this.storage.getFilePreview({
      bucketId: env.appwriteBucketId,
      fileId,
    });
  }
}

// One shared instance for the whole app.
// (The old file exported an undefined variable because of a typo: `serrvice`.)
const postService = new PostService();

export default postService;
