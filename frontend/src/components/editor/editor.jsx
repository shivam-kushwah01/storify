import { useState, useRef } from "react";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";
import "./editor.css";
import api from "../lib/api"; // ✅ import your API instance

const toolbarOptions = [
  [{ font: [] }, { size: [] }],
  ["bold", "italic", "underline", "strike"],
  [{ color: [] }, { background: [] }],
  [{ script: "sub" }, { script: "super" }],
  ["blockquote", "code-block"],
  [{ list: "ordered" }, { list: "bullet" }],
  [{ indent: "-1" }, { indent: "+1" }],
  [{ direction: "rtl" }],
  [{ align: [] }],
  ["link", "image", "video"],
  ["clean"],
];

export default function PostEditor() {
  const [title, setTitle] = useState("");       // ✅ Title field
  const [value, setValue] = useState("");       // ✅ Rich text content
  const [file, setFile] = useState(null);       // ✅ Optional cover image
  const quillRef = useRef(null);

  // Custom image handler (for inline images inside editor)
  const handleImageUpload = () => {
    const input = document.createElement("input");
    input.setAttribute("type", "file");
    input.setAttribute("accept", "image/*");
    input.click();

    input.onchange = async () => {
      const file = input.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = () => {
          const quill = quillRef.current.getEditor();
          const range = quill.getSelection(true);
          quill.insertEmbed(range.index, "image", reader.result);
          quill.setSelection(range.index + 1);
        };
        reader.readAsDataURL(file);
      }
    };
  };

  const modules = {
    toolbar: {
      container: toolbarOptions,
      handlers: { image: handleImageUpload },
    },
  };

  // ✅ Submit post to backend
const handlePost = async () => {
  if (!title.trim() || !value.trim()) {
    alert("Title and content are required");
    return;
  }

  try {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (!storedUser?._id) {
      alert("You must be logged in to create a post!");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("content", value);
    formData.append("author", storedUser._id); // ✅ send user ID
    if (file) formData.append("coverImage", file);

    await api.post("/posts", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    alert("Post created successfully!");
    setTitle("");
    setValue("");
    setFile(null);
  } catch (err) {
    console.error("Post error:", err.response?.data || err.message);
    alert(err.response?.data?.message || "Failed to create post");
  }
};


  return (
    <div className="post-editor-container">
      <h2>Write a New Post</h2>

      {/* ✅ Title input */}
      <input
        type="text"
        placeholder="Enter post title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="post-title-input"
      />

      {/* ✅ Rich text editor */}
      <ReactQuill
        ref={quillRef}
        value={value}
        onChange={setValue}
        theme="snow"
        placeholder="Start typing your post here..."
        modules={modules}
        style={{ height: 300, marginBottom: "1rem" }}
      />

      {/* ✅ Cover image */}
      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
        className="mb-2"
      />

      <button onClick={handlePost} className="post-button">
        Post
      </button>
    </div>
  );
}
