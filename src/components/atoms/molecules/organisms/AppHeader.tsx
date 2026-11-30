import {
  AppBar,
  IconButton,
  Toolbar,
  Typography,
  Tooltip,
} from "@mui/material";

import {
  Brightness4,
  Brightness7,
  Logout,
} from "@mui/icons-material";

import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { useAppTheme } from "../../contexts/ThemeContext";

export function AppHeader() {
  const { user, logout } = useAuth();
  const { mode, toggleTheme } = useAppTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Gestão de Produtos
        </Typography>

        <Typography variant="body2" sx={{ mr: 2 }}>
          {user?.nome}
        </Typography>

        <Tooltip title="Alterar tema">
          <IconButton color="inherit" onClick={toggleTheme}>
            {mode === "light" ? (
              <Brightness4 />
            ) : (
              <Brightness7 />
            )}
          </IconButton>
        </Tooltip>

        <Tooltip title="Sair">
          <IconButton color="inherit" onClick={handleLogout}>
            <Logout />
          </IconButton>
        </Tooltip>
      </Toolbar>
    </AppBar>
  );
}