
import {
  createContext,
  useContext,
  useState,
  useMemo,
  useCallback,
  type ReactNode,
} from "react";

import type { User } from "../types";
import { api } from "../services/api";

interface AuthContextValue {
  user: User | null;
  token: string | null;
  login: (email: string, senha: string) => Promise<void>;
  register: (
    nome: string,
    email: string,
    senha: string
  ) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(
  undefined
);

function getStoredUser(): User | null {
  try {
    const raw = localStorage.getItem("session-user");
    return raw ? (JSON.parse(raw) as User) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [user, setUser] = useState<User | null>(getStoredUser);

  const [token, setToken] = useState<string | null>(() =>
    localStorage.getItem("session-token")
  );

  const login = useCallback(
    async (email: string, senha: string) => {
      const result = await api.login(email, senha);

      setUser(result.usuario);
      setToken(result.token);

      localStorage.setItem(
        "session-user",
        JSON.stringify(result.usuario)
      );

      localStorage.setItem("session-token", result.token);
    },
    []
  );

  const register = useCallback(
    async (nome: string, email: string, senha: string) => {
      await api.register(nome, email, senha);
      await login(email, senha);
    },
    [login]
  );

  const logout = useCallback(() => {
    setUser(null);
    setToken(null);

    localStorage.removeItem("session-user");
    localStorage.removeItem("session-token");
  }, []);

  const value = useMemo(
    () => ({
      user,
      token,
      login,
      register,
      logout,
    }),
    [user, token, login, register, logout]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth deve ser usado dentro de AuthProvider."
    );
  }

  return context;
}
