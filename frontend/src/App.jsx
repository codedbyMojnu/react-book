import { useState } from "react";
export default function App() {
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState("");

  return (
    <div>
      Post length: {posts.length}
      <br />
      Error Message: {error}
    </div>
  );
}
