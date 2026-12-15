import { useContext } from "react";
import { AuthContext } from "../auth.context";
import { login, register, logout } from "../services/auth.api";

/**
 * Auth actions + session state.
 * `loading` is reserved for the initial "am I signed in?" check so that page-level
 * spinners stay predictable; the pages track their own submit state.
 */
export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  const { user, setUser, loading } = context;

  const handleLogin = async ({ email, password }) => {
    try {
      const data = await login({ email, password });
      setUser(data.user);
      return { success: true, data };
    } catch (error) {
      const message = error.response?.data?.message || error.message || "Login failed";
      return { success: false, message };
    }
  };

  const handleRegister = async ({ username, email, password }) => {
    try {
      const data = await register({ username, email, password });
      setUser(data.user);
      return { success: true, data };
    } catch (error) {
      const message = error.response?.data?.message || error.message || "Registration failed";
      return { success: false, message };
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      return { success: true };
    } catch {
      // The cookie is cleared locally either way — treat this as a successful sign-out.
      return { success: false };
    } finally {
      setUser(null);
    }
  };

  return {
    user,
    loading,
    handleLogin,
    handleRegister,
    handleLogout
  };
};
