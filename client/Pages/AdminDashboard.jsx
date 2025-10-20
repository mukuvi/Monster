import { Test } from "./Test";
export const AdminDashboard = () => {
  const [pending, setPending] = useState(true);
  return (
    <div>
      <h1>ADMIN DASHBOARD</h1>

      {pending && <div>Loading ...</div>}

      {/* <Test /> */}
    </div>
  );
};
