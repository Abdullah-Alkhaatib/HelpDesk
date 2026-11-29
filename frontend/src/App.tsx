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
import CreateTicket from "./pages/tickets/CreateTicket";
import MyTickets from "./pages/tickets/MyTickets";
import AgentTickets from "./pages/tickets/AgentTickets";
import Users from "./pages/users/Users";
import AdminTickets from "./pages/tickets/AdminTickets";
import Agents from "./pages/agents/Agents";
import TicketDetails from "./pages/tickets/TicketDetails";
import NotFound from "./pages/NotFound";
import RoleRoute from "./components/common/RoleRoute";

function App() {
  return (
    <>
      <ToastContainer
        position="top-center"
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

          {/* Protected Routes */}
          <Route element={<PrivateRoute />}>
            <Route element={<DashboardLayout />}>

              {/* All Roles */}
              <Route path="/dashboard" element={<Dashboard />} />

              {/* Admin Only */}
              <Route element={<RoleRoute allowedRoles={["Admin"]} />}>
                <Route path="/users" element={<Users />} />
                <Route path="/agents" element={<Agents />} />
                <Route path="/categories" element={<Categories />} />
                <Route path="/tickets" element={<AdminTickets />} />
              </Route>

              {/* Customer Only */}
              <Route element={<RoleRoute allowedRoles={["Customer"]} />}>
                <Route path="/create-ticket" element={<CreateTicket />} />
                <Route path="/my-tickets" element={<MyTickets />} />
              </Route>

              {/* Agent Only */}
              <Route element={<RoleRoute allowedRoles={["Agent"]} />}>
                <Route path="/agent-tickets" element={<AgentTickets />} />
              </Route>

              {/* Admin, Agent, Customer */}
              <Route element={<RoleRoute allowedRoles={["Admin", "Agent", "Customer"]} />}>
                <Route path="/tickets/:id" element={<TicketDetails />} />
              </Route>

            </Route>
          </Route>

          {/* Not Found Route */}
          <Route path="*" element={<NotFound />} />

        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;