import { useState } from "react";
import { Blog } from "./Blog";

export const Test = () => {
  const [posts, setPosts] = useState([
    {
      id: 1,
      name: "james mukuvi",
      email: "james@gmail.com",
    },
    {
      id: 2,
      name: "julia samora",
      email: "julia@gmail.com",
    },
  ]);
  const handleClick = () => {
    setPosts(
      posts.map((post) =>
        post.id === 1 ? { ...posts, name: "john sail" } : post
      )
    );
  };

  return (
    <div>
      {posts.map((post) => {
        <li key={Math.random()}>{post.name}</li>;
      })}

      <button onClick={handleClick}>Change</button>
    </div>
  );
};
