import { useState } from "react";
import supabase from "../supabase-client";
import { useAuth } from "../context/AuthContext";
import { Button } from "./ui/button";

const CreatePost = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [isPending, setIsPending] = useState(false);
  const [imageFile, setImageFile] = useState(null);

  const { session, signInWithGitHub } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsPending(true);

    let imagePublicUrl = null;
    if (imageFile) {
      // Upload image to Supabase storage
      const filePath = `${Date.now()}_${imageFile.name}`;
      const { error: uploadError } = await supabase.storage
        .from("fixmate_images")
        .upload(filePath, imageFile);

      console.log("Upload filePath:", filePath);

      if (uploadError) {
        setIsPending(false);
        console.error("Error uploading image:", uploadError.message);
        return;
      }

      // Get public URL for the uploaded image
      const { data: publicURLData, error: urlError } = await supabase.storage
        .from("fixmate_images")
        .getPublicUrl(filePath);

      console.log("Public URL response:", publicURLData);

      if (urlError || !publicURLData?.publicUrl) {
        setIsPending(false);
        console.error(
          "Error getting public URL:",
          urlError?.message,
          publicURLData
        );
        return;
      }

      imagePublicUrl = publicURLData.publicUrl;
      console.log("Image uploaded successfully:", imagePublicUrl);
    }

    // Insert post into Supabase
    const { error } = await supabase.from("fixmate_table").insert([
      {
        title,
        content,
        image_url: imagePublicUrl,
        avatar_url: session?.user?.user_metadata?.avatar_url || null,
      },
    ]);
    setIsPending(false);
    if (!error) {
      setTitle("");
      setContent("");
      setImageFile(null);
      // Optionally show success message
    } else {
      // Optionally handle error
      console.error(error);
    }
  };

  return session ? (
    <div>
      <form
        className="max-w-sm md:max-w-xl lg:max-w-2xl mx-auto"
        onSubmit={handleSubmit}
      >
        <div className="mb-5">
          <label
            htmlFor="title"
            className="block mb-2 text-sm font-medium dark:text-white"
          >
            Title
          </label>
          <input
            type="text"
            id="title"
            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            placeholder="Enter post title"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        <div className="mb-5">
          <label
            htmlFor="content"
            className="block mb-2 text-sm font-medium dark:text-white"
          >
            Description
          </label>
          <textarea
            rows={20}
            id="content"
            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            placeholder="Write your post content here..."
            required
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
        </div>

        <div>
          <label htmlFor="image" className="block mb-2">
            Image
          </label>
          <input
            type="file"
            id="image"
            accept="image/*"
            onChange={(e) => setImageFile(e.target.files[0])}
            className="mb-5 bg-gray-50 border border-gray-300 text-gray-500  hover:text-gray-900 hover:cursor text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
          />
        </div>

        <button
          type="submit"
          className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
          disabled={isPending}
        >
          {isPending ? "Creating..." : "Create Post"}
        </button>
      </form>
    </div>
  ) : (
    <div>
      <p>Please sign in to create a post.</p>
      <Button onClick={signInWithGitHub}>Sign in with GitHub</Button>
    </div>
  );
};

export default CreatePost;
