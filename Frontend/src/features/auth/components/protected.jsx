import { Navigate } from "react-router";
import { useAuth } from "../hooks/useAuth";
import PageLoader from "../../../shared/ui/PageLoader";

const Protected = ({ children }) => {

  const { loading, user } = useAuth();

  if (loading) {
    return <PageLoader label="Preparing your workspace…" />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

export default Protected;
