// ---------------------------------------------------------------------------
// pages/HomePage.jsx          route: /
// ---------------------------------------------------------------------------
// Shows every ACTIVE post as a grid of cards.
// ---------------------------------------------------------------------------

import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import postService from "../services/postService.js";
import { Container, PostCard } from "../components";

function HomePage() {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);

  // Load the posts once, when the page opens.
  // (The old code listed an undefined variable `input` in the dependency array.)
  useEffect(() => {
    let isCancelled = false; // ignore the answer if the user already left the page

    postService.getPosts().then((rows) => {
      if (!isCancelled) {
        setPosts(rows);
        setIsLoading(false);
      }
    });

    return () => {
      isCancelled = true;
    };
  }, []);

  if (isLoading) {
    return <p className="py-8 text-center">Loading posts...</p>;
  }

  if (posts.length === 0) {
    return (
      <div className="w-full py-8 mt-4 text-center">
        <Container>
          <h1 className="text-2xl font-bold hover:text-gray-500">
            {isLoggedIn ? "No posts yet - add the first one!" : "Login to read posts"}
          </h1>
        </Container>
      </div>
    );
  }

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

export default HomePage;
