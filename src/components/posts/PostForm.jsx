// ---------------------------------------------------------------------------
// components/posts/PostForm.jsx
// ---------------------------------------------------------------------------
// ONE form used for both creating and editing a post.
//   <PostForm />          -> "Add post"  (no `post` prop)
//   <PostForm post={row}/> -> "Edit post" (`post` = the existing Appwrite row)
//
// On submit:
//   create: upload image -> create row (id = slug)
//   edit  : (optional) upload new image -> update row -> delete the old image
// ---------------------------------------------------------------------------

import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import postService from "../../services/postService.js";
import slugify from "../../utils/slugify.js";
import Button from "../ui/Button.jsx";
import Input from "../ui/Input.jsx";
import Select from "../ui/Select.jsx";
import RichTextEditor from "./RichTextEditor.jsx";

const STATUS_OPTIONS = ["active", "inactive"]; // "inactive" = draft, hidden from Home

function PostForm({ post }) {
  const isEditing = Boolean(post);
  const navigate = useNavigate();
  // The old code read `state.user`, which does not exist. The slice is `state.auth`.
  const userData = useSelector((state) => state.auth.userData);

  const [errorMessage, setErrorMessage] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const { register, handleSubmit, setValue, control } = useForm({
    defaultValues: {
      title: post?.title || "",
      slug: post?.$id || "", // a post's slug IS its row id
      content: post?.content || "",
      status: post?.status || "active",
    },
  });

  // Auto-fill the slug while typing the title (only for NEW posts; the slug of
  // an existing post is its id and can never change).
  const titleField = register("title", {
    required: true,
    onChange: isEditing
      ? undefined
      : (event) =>
          setValue("slug", slugify(event.target.value), { shouldValidate: true }),
  });

  const handleSave = async (formData) => {
    setErrorMessage("");

    const newImageFile = formData.image?.[0]; // the <input type="file"> gives a FileList
    if (!isEditing && !newImageFile) {
      setErrorMessage("Please choose a featured image.");
      return;
    }

    setIsSaving(true);
    let uploadedFile = null;

    try {
      // Step 1: upload the new image (if the user picked one).
      if (newImageFile) {
        uploadedFile = await postService.uploadFile(newImageFile);
      }

      if (isEditing) {
        // Step 2a: update the existing post.
        const updatedPost = await postService.updatePost(post.$id, {
          title: formData.title,
          content: formData.content,
          status: formData.status,
          featuredImage: uploadedFile ? uploadedFile.$id : post.featuredImage,
        });

        // The post now uses the new image, so the old one is garbage: remove it.
        if (uploadedFile) await postService.deleteFile(post.featuredImage);

        navigate(`/post/${updatedPost.$id}`);
      } else {
        // Step 2b: create a new post.
        const createdPost = await postService.createPost({
          title: formData.title,
          slug: formData.slug,
          content: formData.content,
          status: formData.status,
          featuredImage: uploadedFile.$id,
          userId: userData.$id,
        });
        navigate(`/post/${createdPost.$id}`);
      }
    } catch (error) {
      // Saving failed (e.g. slug already used): don't leave an orphan image behind.
      if (uploadedFile) await postService.deleteFile(uploadedFile.$id);
      setErrorMessage(error.message);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(handleSave)} className="flex flex-wrap">
      {/* ------- Left column: title, slug, content ------- */}
      <div className="w-2/3 px-2">
        <Input
          label="Title :"
          placeholder="Title"
          className="mb-4"
          {...titleField}
        />
        <Input
          label="Slug :"
          placeholder="Slug"
          className="mb-4"
          readOnly // generated from the title; read-only so it can't break the id rules
          {...register("slug", { required: true })}
        />
        <RichTextEditor
          label="Content :"
          name="content"
          control={control}
          defaultValue={post?.content || ""}
        />
      </div>

      {/* ------- Right column: image, status, submit ------- */}
      <div className="w-1/3 px-2">
        <Input
          label="Featured Image :"
          type="file"
          className="mb-4"
          accept="image/png, image/jpg, image/jpeg, image/gif"
          {...register("image")}
        />
        {isEditing && (
          <div className="w-full mb-4">
            <img
              src={postService.getFilePreviewUrl(post.featuredImage)}
              alt={post.title}
              className="rounded-lg"
            />
          </div>
        )}
        <Select
          label="Status :"
          options={STATUS_OPTIONS}
          className="mb-4"
          {...register("status", { required: true })}
        />

        {errorMessage && <p className="text-red-600 mb-4">{errorMessage}</p>}

        <Button
          type="submit"
          disabled={isSaving}
          bgColor={isEditing ? "bg-green-500" : undefined}
          className="w-full"
        >
          {isSaving ? "Saving..." : isEditing ? "Update" : "Submit"}
        </Button>
      </div>
    </form>
  );
}

export default PostForm;
