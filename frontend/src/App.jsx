import axios from "axios";
import { useEffect, useState } from "react";
import { getFriendlyErrorMessage } from "./utils";

export default function App() {
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState("");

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

  return (
    <div className="max-w-2xl mx-auto p-5">
      <h1 className="text-2xl font-bold mb-5">API Request with Axios</h1>

      {error && (
        <div className="bg-red-100 text-red-600 p-3 rounded mb-4">
          Error: {error}
        </div>
      )}

      <div className="space-y-4">
        {posts.map((post) => (
          <div key={post.id} className="bg-white p-4 rounded-lg shadow border">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gray-300"></div>

              <div>
                <h3 className="font-semibold">React Bangla</h3>
                <p className="text-xs text-gray-500">Just now</p>
              </div>
            </div>

            <h2 className="font-semibold mb-2">{post.title}</h2>
            <p className="text-gray-600">{post.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
