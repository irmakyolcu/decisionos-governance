import { Navigate } from "react-router-dom";

export function RegistrationClosedRoute() {
  return <Navigate to="/auth" replace />;
}
