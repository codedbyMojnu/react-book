import { useState } from "react";
import EditPostEditor from "./EditPostEditor";

export default function PostList({ posts, onEdit, onDelete }) {
  const [editingPostId, setEditingPostId] = useState(null);

  return (
    <div className="mt-4 space-y-4">
      {posts.length > 0
        ? posts.map((post) => (
            <div
              key={post.id}
              className="bg-white p-4 rounded-lg shadow border"
            >
              {editingPostId !== post.id && (
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-gray-300"></div>

                    <div>
                      <h3 className="font-semibold">React Bangla</h3>
                      <p className="text-xs text-gray-500">Just now</p>
                    </div>
                  </div>

                  <h2 className="font-semibold mb-2">{post.title}</h2>
                  <p className="text-gray-600">{post.body}</p>
                  <div className="mt-4 flex justify-end gap-2">
                    <button
                      className="px-3 py-1 border rounded"
                      onClick={() => setEditingPostId(post.id)}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => onDelete(post.id)}
                      className="px-3 py-1 bg-red-500 text-white rounded"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              )}
              {editingPostId === post.id && (
                <EditPostEditor
                  postId={post.id}
                  onEdit={onEdit}
                  setEditingPostId={setEditingPostId}
                />
              )}
            </div>
          ))
        : "No Post Found"}
    </div>
  );
}
