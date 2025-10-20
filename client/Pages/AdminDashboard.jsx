import { Test } from "./Test";
import { useEffect, useState } from "react";
import { useFetch } from "./useEffect";
export const AdminDashboard = () => {
  const { pending, data, error } = useFetch;
  return (
    <div>
      <h1>ADMIN DASHBOARD</h1>

      {pending && <div>Loading ... </div>}
      {error && <div>{error}</div>}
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
