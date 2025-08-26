import React, { useState, useRef, useEffect } from "react";
import api from "../lib/api";
import defaultImg from "../../../public/user1.png";
import "./UserProfile.css";

export default function UserProfile() {
  const [user, setUser] = useState({});
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const fileInputRef = useRef(null);

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchUser();
    fetchPosts();
  }, []);

  // ✅ Get current user
  const fetchUser = async () => {
    try {
      const res = await api.get("/users/me", { withCredentials: true });
      console.log(res.data);
      setUser(res.data);
      setName(res.data.name || "");
      setEmail(res.data.email || "");
    } catch (err) {
      console.error("Error fetching user:", err);
    }
  };

  // ✅ Get current user's posts only
  const fetchPosts = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/posts/${user._id}`); 
      setPosts(res.data.posts || []);
    } catch (err) {
      console.error("Error fetching posts:", err);
      setError("Failed to load posts");
      setPosts([]);
    } finally {
      setLoading(false);
    }
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setUser((prev) => ({ ...prev, photo: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerPhotoUpload = () => {
    fileInputRef.current.click();
  };

  // ✅ Save updated info
  const handleSave = async () => {
    try {
      const res = await api.put("/users/me", {
        name,
        email,
        photo: user.photo || null,
      });

      setUser(res.data);
      localStorage.setItem("user", JSON.stringify(res.data));
      setEditing(false);
      alert("Profile updated successfully!");
    } catch (err) {
      console.error("Update error:", err);
      alert(err.response?.data?.message || "Failed to update profile");
    }
  };

  return (
    <div className="profile-container">
      <div className="profile-header">
        <div className="photo-section">
          <img
            src={user.photo || defaultImg}
            alt="Profile"
            className="profile-photo"
          />
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handlePhotoChange}
            style={{ display: "none" }}
          />
        </div>

        <div className="profile-info">
          {editing ? (
            <>
              <div className="input-group">
                <label htmlFor="name">Name:</label>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="input-group">
                <label htmlFor="email">Email:</label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="profile-buttons">
                <button className="save-btn" onClick={handleSave}>
                  Save
                </button>
                <button
                  className="cancel-btn"
                  onClick={() => setEditing(false)}
                >
                  Cancel
                </button>
              </div>
            </>
          ) : (
            <>
              <h2>{user.name || "User Name"}</h2>
              <p>{user.email || "user@example.com"}</p>
              <button
                className="photo-upload-button"
                onClick={triggerPhotoUpload}
              >
                Change Photo
              </button>
              <button
                className="edit-profile-button"
                onClick={() => setEditing(true)}
              >
                Edit Profile
              </button>
            </>
          )}
        </div>
      </div>

      <div className="posts-section">
        <h3>Your Posts</h3>

        {loading && <div className="loading">Loading posts...</div>}

        {error && <div className="error">{error}</div>}

        {!loading && !error && posts.length === 0 && (
          <div className="no-posts">You haven't created any posts yet.</div>
        )}

        <div className="posts-grid">
          {posts.map((post) => (
            <div key={post._id || post.id} className="post-card">
              <h4 className="post-title">{post.title}</h4>
              <p className="post-content">{post.content.slice(0, 150)}...</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
