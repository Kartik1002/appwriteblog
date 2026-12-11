// ---------------------------------------------------------------------------
// pages/EditPostPage.jsx      route: /edit-post/:slug   (logged-in users only)
// ---------------------------------------------------------------------------
// Loads the post named in the URL, then shows PostForm pre-filled with it.
// ---------------------------------------------------------------------------

import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import postService from "../services/postService.js";
import { Container, PostForm } from "../components";

function EditPostPage() {
  // `null` = "not loaded yet". (The old code started with [] which is truthy,
  // so the form opened as if a post existed, with garbage data.)
  const [post, setPost] = useState(null);
  const { slug } = useParams(); // the :slug part of the URL
  const navigate = useNavigate();

  useEffect(() => {
    let isCancelled = false;

    postService.getPost(slug).then((row) => {
      if (isCancelled) return;
      if (row) setPost(row);
      else navigate("/"); // post doesn't exist -> go home
    });

    return () => {
      isCancelled = true;
    };
  }, [slug, navigate]);

  if (!post) return null; // still loading

  return (
    <div className="py-8">
      <Container>
        <PostForm post={post} />
      </Container>
    </div>
  );
}

export default EditPostPage;
