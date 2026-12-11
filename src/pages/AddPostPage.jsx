// ---------------------------------------------------------------------------
// pages/AddPostPage.jsx       route: /add-post   (logged-in users only)
// ---------------------------------------------------------------------------
// Page that holds the empty PostForm for writing a new post.
// ---------------------------------------------------------------------------

import { Container, PostForm } from "../components";

function AddPostPage() {
  return (
    <div className="py-8">
      <Container>
        <PostForm />
      </Container>
    </div>
  );
}

export default AddPostPage;
