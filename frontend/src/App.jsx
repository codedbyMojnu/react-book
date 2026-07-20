import axios from "axios";
import { useEffect, useState } from "react";
import AddPostEditor from "./components/AddPostEditor";
import PostList from "./components/PostList";
import { getFriendlyErrorMessage } from "./utils";

export default function App() {
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState("");

  // Handle Get All Post: After Complete 1st Component Render

  useEffect(() => {
    async function fetchPosts() {
      try {
        const response = await axios.get("http://localhost:8000/posts");
        if (response.status === 200) {
          setPosts(response.data);
        }
      } catch (error) {
        setError(getFriendlyErrorMessage(error));
      }
    }

    fetchPosts();
  }, []);

  // Handle Add Post
  async function handleAddPost(post) {
    const newPost = {
      id: post.id ?? Date.now().toString(),
      title: post.title,
      body: post.body,
    };

    try {
      const response = await axios.post("http://localhost:8000/posts", newPost);
      if (response.status === 201) {
        setPosts((previousPosts) => [...previousPosts, response.data]);
      }
    } catch (err) {
      setError(getFriendlyErrorMessage(err));
    }
  }

  // Handle Edit Post
  async function handleEditPost(postId, updatedFields) {
    try {
      const response = await axios.patch(
        `http://localhost:8000/posts/${postId}`,
        updatedFields,
      );
      if (response.status === 200) {
        setPosts((prevPosts) => {
          return prevPosts.map((post) =>
            post.id === postId ? response.data : post,
          );
        });
      }
    } catch (err) {
      setError(getFriendlyErrorMessage(err));
    }
  }

  // Handle Delete Post
  async function handleDeletePost(postId) {
    const userConfirmed = window.confirm("Sure, want to delete this!");
    if (!userConfirmed) return;
    try {
      const response = await axios.delete(
        `http://localhost:8000/posts/${postId}`,
      );
      if (response.status === 200) {
        setPosts((prevPosts) => prevPosts.filter((post) => post.id !== postId));
      }
    } catch (err) {
      setError(getFriendlyErrorMessage(err));
    }
  }
  return (
    <div className="max-w-2xl mx-auto p-5">
      <h1 className="text-2xl font-bold mb-5 text-center">
        API Request with Axios
      </h1>
      <AddPostEditor onAddPost={handleAddPost} />

      {error && (
        <div className="bg-red-100 text-red-600 p-3 rounded mb-4">
          Error: {error}
        </div>
      )}

      <PostList
        posts={posts}
        onEdit={handleEditPost}
        onDelete={handleDeletePost}
      />
    </div>
  );
}
