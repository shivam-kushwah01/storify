import { useState, useEffect } from "react";
import { RiHeartLine, RiHeartFill, RiChat1Line, RiShareLine } from "react-icons/ri";
import "./card.css";
import defaultAvatar from "./avatar.jpeg";
import api from "../lib/api";

export default function Card({ post }) {
  const [isFollowing, setIsFollowing] = useState(false);
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [comments, setComments] = useState([]);

  useEffect(() => {
    if (!post?._id) return;
    api.get(`/posts/${post._id}/comments`).then((res) => setComments(res.data.comments));
  }, [post?._id]);

  const handleFollow = () => setIsFollowing(!isFollowing);

  const handleLike = () => {
    setLikeCount((prev) => (liked ? prev - 1 : prev + 1));
    setLiked(!liked);
  };

  const handleShare = () => alert("Share functionality to be implemented!");

  if (!post) return null;

  return (
    <div className="card">
      <div className="profile">
        <div className="profile-img">
          {post.author?.avatar ? (
            <img src={post.author.avatar} alt="Profile" />
          ) : (
            <img src={defaultAvatar} alt="No image" />
          )}
        </div>
        <div className="username">{post.author?.name || "Unknown"}</div>
        <button onClick={handleFollow}>
          {isFollowing ? "Following ✓" : "Follow +"}
        </button>
      </div>

      <hr />

      <div className="post">
        {post.coverImage && (
          <div className="photo">
            <img src={post.coverImage} alt="Post" />
          </div>
        )}
        <h1 className="text-2xl font-bold">{post.title}</h1>
        <div className="content">{post.content}</div>
      </div>

      <div className="support">
        <div
          className="like"
          onClick={handleLike}
          style={{ cursor: "pointer" }}
        >
          Like {liked ? <RiHeartFill color="red" /> : <RiHeartLine />} {likeCount}
        </div>

        <h2 className="mt-6 text-lg">Comments</h2>
        {comments.map((c) => (
          <p key={c._id} className="border-b py-2">
            {c.content}
          </p>
        ))}

        <div
          className="share"
          onClick={handleShare}
          style={{ cursor: "pointer" }}
        >
          Share <RiShareLine />
        </div>
      </div>
    </div>
  );
}
