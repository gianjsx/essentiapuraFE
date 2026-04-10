import "./App.css";
import { Route, Routes } from "react-router-dom";
import { Home } from "./pages/Home";
import { PerfumeProvider } from "./context/ContextPerfum";
import Perfum from "./pages/Perfum";
import Navbar from "./components/Navbar";
import logoWhat from "./assets/logoWhats.webp";
import { Link } from "react-router-dom";
import Brand from "./pages/Brand";
import Admin from "./pages/Admin";
import { ToastContainer, Bounce } from "react-toastify";
import Login from "./pages/Login";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Register from "./pages/Register";

const App = () => {
  return (
    <div className="body">
      <PerfumeProvider>
        <Navbar></Navbar>
        <div className="appContainer">
          <div
            className="divWhats"
            onClick={() => {
              window.open("https://wa.me/+50432134097", "_blank");
            }}
          >
            <Link>
              <img className="imgWhats" src={logoWhat} alt="" />
            </Link>
          </div>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/brand/:brand" element={<Brand />} />
            <Route path="/perfum/:id" element={<Perfum />} />
            <Route
              path="/register"
              element={
                <ProtectedRoute>
                  <Register />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/"
              element={
                <ProtectedRoute>
                  <Admin />
                </ProtectedRoute>
              }
            />

            <Route path="/login/" element={<Login />} />
          </Routes>
        </div>
      </PerfumeProvider>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
        transition={Bounce}
      />
    </div>
  );
};

export default App;
