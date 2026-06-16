import { createContext, useContext, useState, ReactNode } from "react";

interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  username: string;
  role: "GUEST" | "ADMIN";
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem("meridian_auth");
    return saved ? JSON.parse(saved) : null;
  });

  const login = async (email: string, lastName: string) => {
    // Simulating a backend call to user-service
    // In the real system, this would be a POST to /api/auth/login
    const mockUser: User = {
      id: "u-" + Math.random().toString(36).slice(2, 7),
      firstName: email.split("@")[0],
      lastName: lastName,
      email: email,
      username: email.split("@")[0].toLowerCase(),
      role: email.includes("admin") ? "ADMIN" : "GUEST"
    };
    setUser(mockUser);
    localStorage.setItem("meridian_auth", JSON.stringify(mockUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("meridian_auth");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}
