// ---------------------------------------------------------------------------
// components/posts/PostCard.jsx
// ---------------------------------------------------------------------------
// A small clickable card (image + title) used in the post grids.
// Usage: <PostCard post={post} />   where `post` is a row from Appwrite.
// ---------------------------------------------------------------------------

import { Link } from "react-router-dom";
import postService from "../../services/postService.js";

function PostCard({ post }) {
  const { $id, title, featuredImage } = post;

  return (
    // The post's id is its slug, so this links to /post/<slug>.
    <Link to={`/post/${$id}`}>
      <div className="w-full bg-gray-100 rounded-xl p-4">
        {featuredImage && (
          <div className="w-full justify-center mb-4">
            <img
              src={postService.getFilePreviewUrl(featuredImage)}
              alt={title}
              className="rounded-xl"
            />
          </div>
        )}
        <h2 className="text-xl font-bold">{title}</h2>
      </div>
    </Link>
  );
}

export default PostCard;
