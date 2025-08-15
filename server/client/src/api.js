import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api", // Your backend base URL
});

// GET all posts
export const getPosts = () => API.get("/posts");

// CREATE a post
export const createPost = (newPost) => API.post("/posts", newPost);

// UPDATE a post
export const updatePost = (id, updatedPost) =>
  API.put(`/posts/${id}`, updatedPost);

// DELETE a post
export const deletePost = (id) => API.delete(`/posts/${id}`);
