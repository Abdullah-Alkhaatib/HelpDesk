import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import Register from "./pages/auth/Register";
import Login from "./pages/auth/Login";
import DashboardLayout from "./components/layout/DashboardLayout";
import Dashboard from "./pages/dashboard/Dashboard";
import PrivateRoute from "./components/common/PrivateRoute";
import GuestRoute from "./components/common/GuestRoute";
import { getToken } from "./services/tokenService";
import Categories from "./pages/categories/Categories";

function App() {
  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={2000}
        theme="colored"
      />

      <BrowserRouter>
        <Routes>

          <Route
            path="/"
            element={
              <Navigate to={getToken() ? "/dashboard" : "/login"} replace />
            }
          />

          {/* Auth Routes - Guest */}
          <Route element={<GuestRoute />}>
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
          </Route>

          {/* Dashboard Routes - protected */}
          <Route element={<PrivateRoute />}>
            <Route path="/dashboard" element={<DashboardLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="categories" element={<Categories />} />
            </Route>
          </Route>

        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;