import { useState } from "react";

export default function AddPostEditor({ onAddPost }) {
  const [post, setPost] = useState({
    title: "",
    body: "",
  });

  function handleChange(e) {
    setPost((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSumitPost(e) {
    e.preventDefault();
    if (!post.title.trim()) return;
    onAddPost(post);
    setPost({
      title: "",
      body: "",
    });
  }

  return (
    <div className="bg-white border rounded-lg p-4 shadow-sm">
      <div className="flex gap-3">
        <div className="w-10 h-10 rounded-full bg-gray-300"></div>
        <form onSubmit={handleSumitPost}>
          <div className="flex-1 space-y-3">
            <input
              type="text"
              name="title"
              placeholder="Post title..."
              className="w-full border rounded p-2"
              value={post.title}
              onChange={handleChange}
            />

            <textarea
              rows="4"
              name="body"
              placeholder="What's on your mind?"
              className="w-full border rounded p-2 resize-none"
              value={post.body}
              onChange={handleChange}
            />

            <div className="text-right">
              <button
                type="submit"
                className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700"
              >
                Post
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
