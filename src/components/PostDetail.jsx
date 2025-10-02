import { useState, useEffect } from "react";
import supabase from "../supabase-client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import LikeButton from "./LikeButton";

const PostDetail = ({ postId }) => {
  const [post, setPost] = useState();

  const fetchPostById = async () => {
    const { data, error } = await supabase
      .from("fixmate_table")
      .select("*")
      .eq("id", postId)
      .single();

    if (error) throw new Error("Fetch error:", error.message);
    setPost(data);
  };

  useEffect(() => {
    fetchPostById();
  }, [postId]);

  if (!post) return <div>Loading...</div>;

  return (
    <div className="space-y-6 p-4">
      <h2 className="text-6xl font-bold mb-6 text-center bg-gradient-to-r from-blue-500 to-blue-700 bg-clip-text text-transparent">
        {post?.title}
      </h2>
      {post?.image_url && (
        <div className="flex justify-center">
          <img
            src={post.image_url}
            alt={post?.title}
            className=" h-auto max-w-xl max-h-96 rounded m-4"
          />
        </div>
      )}
      <p className="text-gray-400 max-w-6xl break-words  mx-auto">
        {post?.content}
      </p>
      <div className="flex flex-col max-w-6xl mx-auto gap-1">
        <Avatar>
          <AvatarImage src={post.avatar_url} />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
        <p className="text-gray-500 max-w-6xl  text-sm">
          Posted on: {new Date(post.created_at).toLocaleDateString()}
        </p>
      </div>
      <LikeButton postId={postId} />
      {/* <CommentSection postId={postId} /> */}
    </div>
  );
};

export default PostDetail;
