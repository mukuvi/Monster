import { Test } from "./Test";
import { useEffect, useState } from "react";
import { useFetch } from "./useEffect";
export const AdminDashboard = () => {
  const { pending, data, error } = useFetch(
    "https://jsonplaceholder.typicode.com/todos/1"
  );
  return (
    <div>
      <h1>ADMIN DASHBOARD</h1>

      {pending && <div>Loading ... </div>}
      {error && <div>{error}</div>}
      {data && (
        <div>
          <p>ID: {data.id}</p>
          <p>Title: {data.title}</p>
          <p>Completed: {data.completed ? "Yes" : "No"}</p>
        </div>
      )}

      {/* <Test /> */}
    </div>
  );
};
