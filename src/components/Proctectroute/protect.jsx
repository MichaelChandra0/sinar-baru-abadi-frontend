import { Navigate, Outlet, useLocation } from "react-router-dom";
import { clearAdminToken, isAdminTokenValid } from "../../auth/adminAuth";

const ProtectedRoute = () => {
  const location = useLocation();

  if (!isAdminTokenValid()) {
    clearAdminToken();
    return (
      <Navigate
        to="/admin/login"
        replace
        state={{ from: location }}
      />
    );
  }

  return <Outlet />;
};

export default ProtectedRoute;