import React from "react";
import { Button } from "./ui/button";
import supabase from "../supabase-client";
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
const LikeButton = ({ postId }) => {
  const [vote, setVote] = useState(0);

  const { session } = useAuth();
  if (!session || !session.user) {
    throw new Error("You must be logged in to vote");
  }

  const Vote = async (voteValue) => {
    const { error } = await supabase.from("votes").insert({
      vote: voteValue,
      post_id: postId,
      user_id: session.user.id,
    });
    if (error) {
      throw new Error("Vote error:", error.message);
    }
    // Optionally update local vote state or refetch votes here
  };

  return (
    <div>
      <Button onClick={() => Vote(1)}>like</Button>
      <Button onClick={() => Vote(-1)}>dislike</Button>
      <p>Votes: {vote}</p>
    </div>
  );
};

export default LikeButton;
