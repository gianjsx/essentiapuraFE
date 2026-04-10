import AdminBrand from "../components/AdminBrand";
import FormAdmin from "../components/FormAdmin";
import TablePerfume from "../components/TablePerfume";
import Register from "../components/RegisterUser";

const Admin = () => {
  const data = localStorage.getItem("user")
    ? JSON.parse(localStorage.getItem("user"))
    : null;
  return (
    <div>
      <FormAdmin />
      <TablePerfume />
      <hr />
      <br />
      {data.role === "admin" && <AdminBrand />}
      {data.role === "admin" && <Register />}
    </div>
  );
};

export default Admin;
