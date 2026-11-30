
import { useState, type FormEvent } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import {
  Box,
  Container,
  Typography,
  Link,
  Alert,
  Paper,
  Stack,
} from "@mui/material";

import { AppButton } from "../components/atoms/AppButton";
import { FormField } from "../components/molecules/FormField";
import { useAuth } from "../contexts/AuthContext";

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setErro("");

    try {
      await login(email, senha);
      navigate("/produtos");
    } catch (error) {
      setErro(
        error instanceof Error
          ? error.message
          : "Não foi possível entrar."
      );
    }
  };

  return (
    <Container maxWidth="sm">
      <Paper elevation={3} sx={{ p: 4, mt: 8 }}>
        <Stack spacing={3}>
          <Typography variant="h4" textAlign="center">
            Entrar
          </Typography>

          {erro && <Alert severity="error">{erro}</Alert>}

          <Box component="form" onSubmit={handleSubmit}>
            <Stack spacing={2}>
              <FormField
                label="E-mail"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />

              <FormField
                label="Senha"
                type="password"
                value={senha}
                onChange={(event) => setSenha(event.target.value)}
                required
              />

              <AppButton type="submit" fullWidth>
                Entrar
              </AppButton>
            </Stack>
          </Box>

          <Typography textAlign="center">
            Ainda não possui conta?{" "}
            <Link component={RouterLink} to="/cadastro">
              Cadastre-se
            </Link>
          </Typography>
        </Stack>
      </Paper>
    </Container>
  );
}
