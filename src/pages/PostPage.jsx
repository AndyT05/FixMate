import PostList from "../components/PostList";
import { useState, useEffect } from "react";
import supabase from "../supabase-client";

const PostPage = () => {
  const [posts, setPosts] = useState([]);

  const fetchPosts = async () => {
    const { data, error } = await supabase
      .from("fixmate_table")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) throw new Error(error.message);
    setPosts(data);
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div>
      <PostList posts={posts} />
      {console.log(posts)}
    </div>
  );
};

export default PostPage;
