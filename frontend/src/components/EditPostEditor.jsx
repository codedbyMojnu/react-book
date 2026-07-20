import axios from "axios";
import { useEffect, useState } from "react";

export default function EditPostEditor({ postId, setEditingPostId, onEdit }) {
  const [post, setPost] = useState({
    id: null,
    title: "",
    body: "",
  });

  useEffect(() => {
    async function getSinglePost(postId) {
      try {
        const response = await axios.get(
          `http://localhost:8000/posts/${postId}`,
        );
        if (response.status === 200) {
          setPost(response.data);
        }
      } catch (err) {
        console.log(err);
      }
    }
    if (postId !== null) {
      getSinglePost(postId);
    }
  }, [postId]);

  function handleEditChange(e) {
    setPost((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function saveEdit(postId) {
    onEdit(postId, post);
    setEditingPostId(null);
  }

  return (
    <div className="space-y-2">
      <input
        type="text"
        name="title"
        value={post.title}
        onChange={handleEditChange}
        className="w-full border rounded p-2"
      />
      <textarea
        name="body"
        rows="4"
        value={post.body}
        onChange={handleEditChange}
        className="w-full border rounded p-2 resize-none"
      />
      <div className="flex justify-end gap-2">
        <button
          onClick={() => setEditingPostId(null)}
          className="px-3 py-1 border rounded"
        >
          Cancel
        </button>
        <button
          onClick={() => saveEdit(post.id)}
          className="px-3 py-1 bg-blue-600 text-white rounded"
        >
          Save
        </button>
      </div>
    </div>
  );
}
