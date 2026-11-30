
import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import {
  createTheme,
  ThemeProvider as MuiThemeProvider,
} from "@mui/material/styles";

import CssBaseline from "@mui/material/CssBaseline";
import type { ThemeMode } from "../../../../types";

interface ThemeContextValue {
  mode: ThemeMode;
  toggleTheme: () => void;
}

const ThemeContext = createContext<
  ThemeContextValue | undefined
>(undefined);

export function AppThemeProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [mode, setMode] = useState<ThemeMode>(() =>
    localStorage.getItem("theme") === "dark"
      ? "dark"
      : "light"
  );

  const toggleTheme = () => {
    setMode((current) => {
      const next = current === "light" ? "dark" : "light";

      localStorage.setItem("theme", next);

      return next;
    });
  };

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          primary: {
            main: "#2563eb",
          },
        },
      }),
    [mode]
  );

  return (
    <ThemeContext.Provider value={{ mode, toggleTheme }}>
      <MuiThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </MuiThemeProvider>
    </ThemeContext.Provider>
  );
}

export function useAppTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error(
      "useAppTheme deve ser usado dentro de AppThemeProvider."
    );
  }

  return context;
}
