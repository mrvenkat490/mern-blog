import { useEffect, useState } from "react";
import { getPosts, createPost, deletePost, updatePost } from "./api"; // import from api.js
import "./App.css";

function App() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editingPost, setEditingPost] = useState(null); // track if editing

  // Load posts on page load
  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    const { data } = await getPosts();
    setPosts(data);
  };

  // Add or Update Post
  const handleAddOrUpdate = async (e) => {
    e.preventDefault();
    if (!title || !content) return;

    if (editingPost) {
      // Update existing post
      await updatePost(editingPost._id, { title, content });
      setEditingPost(null);
    } else {
      // Create new post
      await createPost({ title, content });
    }

    setTitle("");
    setContent("");
    loadPosts();
  };

  // Delete Post
  const handleDelete = async (id) => {
    await deletePost(id);
    loadPosts();
  };

  // Start editing
  const startEdit = (post) => {
    setEditingPost(post);
    setTitle(post.title);
    setContent(post.content);
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditingPost(null);
    setTitle("");
    setContent("");
  };

  return (
    <div className="App">
      <h1>My Blog</h1>

      {/* Blog Form */}
      <form onSubmit={handleAddOrUpdate}>
        <input
          type="text"
          placeholder="Blog title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="Blog content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <button type="submit">
          {editingPost ? "Update Blog" : "Add Blog"}
        </button>
        {editingPost && (
          <button type="button" onClick={cancelEdit}>
            Cancel
          </button>
        )}
      </form>

      {/* Blog List */}
      <div>
        {posts.map((post) => (
          <div key={post._id} className="post">
            <h2>{post.title}</h2>
            <p>{post.content}</p>
            <button onClick={() => handleDelete(post._id)}>Delete</button>
            <button onClick={() => startEdit(post)}>Edit</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
