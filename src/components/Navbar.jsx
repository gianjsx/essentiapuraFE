import logo from "../../public/logoPng.png";
import logoName from "../../public/logoName.png";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const data = localStorage.getItem("user")
    ? JSON.parse(localStorage.getItem("user"))
    : null;
  return (
    <div className="navBar">
      <div className="navBar-Content">
        <div className="navBar-Content-Logo">
          <Link to={"/"}>
            <img className="logo" src={logo} alt="" />
            <img className="logoName" src={logoName} alt="" />
          </Link>
        </div>
        <div className="navBar-Content-Menu">
          {localStorage.getItem("user") && (
            <>
              <button
                onClick={() => {
                  console.log("Logging out");
                  localStorage.removeItem("user");
                  navigate("/login");
                }}
                className="btnLogout"
              >
                Log Out
              </button>
              <p>{data.username}</p>
              <p>{data.role}</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
