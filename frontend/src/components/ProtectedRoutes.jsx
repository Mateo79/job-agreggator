import { Navigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

export default function ProtectedRoute({ children, requiredRole }) {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  try {
    const decoded = jwtDecode(token);

    const role = decoded.role?.trim().toLowerCase();

    console.log("ROLE DEBUG:", role, "REQUIRED:", requiredRole);

    if (requiredRole) {
      const allowed = Array.isArray(requiredRole)
        ? requiredRole.includes(role)
        : role === requiredRole;

      if (!allowed) {
        return <Navigate to="/dashboard" replace />;
      }
    }

    return children;
  } catch (err) {
    return <Navigate to="/login" replace />;
  }
}