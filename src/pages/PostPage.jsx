// ---------------------------------------------------------------------------
// pages/PostPage.jsx          route: /post/:slug   (public)
// ---------------------------------------------------------------------------
// Shows one full post. The author additionally sees Edit and Delete buttons.
// ---------------------------------------------------------------------------

import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import parse from "html-react-parser";
import DOMPurify from "dompurify";
import postService from "../services/postService.js";
import { Button, Container } from "../components";

function PostPage() {
  const [post, setPost] = useState(null);
  const { slug } = useParams();
  const navigate = useNavigate();
  const userData = useSelector((state) => state.auth.userData);

  // Only the user who wrote the post may edit or delete it.
  const isAuthor = Boolean(post && userData && post.userId === userData.$id);

  useEffect(() => {
    let isCancelled = false;

    postService.getPost(slug).then((row) => {
      if (isCancelled) return;
      if (row) setPost(row);
      else navigate("/");
    });

    return () => {
      isCancelled = true;
    };
  }, [slug, navigate]);

  const handleDelete = async () => {
    const wasDeleted = await postService.deletePost(post.$id);
    if (wasDeleted) {
      await postService.deleteFile(post.featuredImage); // also remove its image
      navigate("/");
    }
  };

  if (!post) return null; // still loading

  return (
    <div className="py-8">
      <Container>
        <div className="w-full flex justify-center mb-4 relative border rounded-xl p-2">
          <img
            src={postService.getFilePreviewUrl(post.featuredImage)}
            alt={post.title}
            className="rounded-xl"
          />

          {isAuthor && (
            <div className="absolute right-6 top-6">
              <Link to={`/edit-post/${post.$id}`}>
                <Button bgColor="bg-green-500" className="mr-3">
                  Edit
                </Button>
              </Link>
              <Button bgColor="bg-red-500" onClick={handleDelete}>
                Delete
              </Button>
            </div>
          )}
        </div>

        <div className="w-full mb-6">
          <h1 className="text-2xl font-bold">{post.title}</h1>
        </div>

        {/* SECURITY: post.content is HTML written by any user. DOMPurify strips
            dangerous parts (<script>, onerror=..., etc.) before we render it,
            otherwise one malicious post could run code in every reader's browser. */}
        <div className="post-content">{parse(DOMPurify.sanitize(post.content))}</div>
      </Container>
    </div>
  );
}

export default PostPage;
