export const Blog = ({ blogs }) => {
  return (
    <div>
      {blogs.map((blog) => (
        <div key={blog.author}>
          <h1>Title: {blog.title}</h1>
          <h3>Author: {blog.author}</h3>
          <p>Description: {blog.description}</p>
        </div>
      ))}
    </div>
  );
};
