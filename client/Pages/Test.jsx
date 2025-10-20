import { useState } from "react";
import { Blog } from "./Blog";

export const Test = () => {
  const [blogs, setBlogs] = useState([
    {
      title: "React Takes Over",
      author: "James Ngandu",
      description:
        "React's journey from a simple library to dominating front-end development.",
    },
    {
      title: "Mastering Async JavaScript",
      author: "Aisha Khan",
      description:
        "A deep dive into promises, async/await, and handling asynchronous code like a pro.",
    },
    {
      title: "The Rise of Serverless",
      author: "Liam O'Connor",
      description:
        "Exploring how serverless architecture is reshaping backend development.",
    },
    {
      title: "CSS in 2025: What's New?",
      author: "Sofia Martinez",
      description:
        "A look at upcoming CSS features and how to future-proof your styles.",
    },
  ]);

  return (
    <div>
      <Blog blogs={blogs} />
    </div>
  );
};
