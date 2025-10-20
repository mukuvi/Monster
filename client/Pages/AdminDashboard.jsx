import { Test } from "./Test";
import { useEffect, useState } from "react";
export const AdminDashboard = () => {
  const [pending, setPending] = useState(true);
  const [todos, setTodos] = useState(null);

  useEffect(() => {
    const fetchTodo = async () => {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/todos/1"
        );
        if (!response.ok) {
          throw new Error("Network response was not ok");
        } else {
          let data = await response.json();
          setTodos(data);
          setPending(false);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchTodo();
  }, []);

  return (
    <div>
      <h1>ADMIN DASHBOARD</h1>

      {pending && <div>Loading ... </div>}
      {todos && (
        <div>
          <p>ID: {todos.id}</p>
          <p>Title: {todos.title}</p>
          <p>Completed: {todos.completed ? "Yes" : "No"}</p>
        </div>
      )}

      {/* <Test /> */}
    </div>
  );
};
