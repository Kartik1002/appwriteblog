// ---------------------------------------------------------------------------
// pages/AllPostsPage.jsx      route: /all-posts   (logged-in users only)
// ---------------------------------------------------------------------------
// Like the home page, but with NO status filter, so drafts ("inactive") show too.
// ---------------------------------------------------------------------------

import { useEffect, useState } from "react";
import postService from "../services/postService.js";
import { Container, PostCard } from "../components";

function AllPostsPage() {
  const [posts, setPosts] = useState([]);

  // The old code fetched during render (an endless fetch -> setState loop)
  // and its `.map` never returned the cards. Fetch once, inside useEffect.
  useEffect(() => {
    let isCancelled = false;

    postService.getPosts([]).then((rows) => {
      if (!isCancelled) setPosts(rows);
    });

    return () => {
      isCancelled = true;
    };
  }, []);

  return (
    <div className="w-full py-8">
      <Container>
        <div className="flex flex-wrap">
          {posts.map((post) => (
            <div key={post.$id} className="p-2 w-1/4">
              <PostCard post={post} />
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}

export default AllPostsPage;
