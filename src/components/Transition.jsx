import { useState, useTransition } from "react";

function Transition() {
  const [posts, setPosts] = useState([]);
  const [isPending, startTransition] = useTransition();

  const loadPosts = () => {
    startTransition(() => {
      fetch("https://jsonplaceholder.typicode.com/posts")
        .then((res) => res.json())
        .then((posts) => setPosts(posts))
        .catch((err) => console.log(err));
    });
  };
  return (
    <>
      <h1>Post</h1>
      {isPending && <p>Loading...</p>}
      <button onClick={loadPosts}>Posts</button>
      <ul>
        {posts.map((post) => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ul>
    </>
  );
}

export default Transition;
