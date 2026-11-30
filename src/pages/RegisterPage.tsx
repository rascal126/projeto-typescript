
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

export function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setErro("");

    try {
      await register(nome, email, senha);
      navigate("/produtos");
    } catch (error) {
      setErro(
        error instanceof Error
          ? error.message
          : "Não foi possível realizar o cadastro."
      );
    }
  };

  return (
    <Container maxWidth="sm">
      <Paper elevation={3} sx={{ p: 4, mt: 8 }}>
        <Stack spacing={3}>
          <Typography variant="h4" textAlign="center">
            Criar conta
          </Typography>

          {erro && <Alert severity="error">{erro}</Alert>}

          <Box component="form" onSubmit={handleSubmit}>
            <Stack spacing={2}>
              <FormField
                label="Nome"
                value={nome}
                onChange={(event) => setNome(event.target.value)}
                required
              />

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
                inputProps={{ minLength: 6 }}
                required
              />

              <AppButton type="submit" fullWidth>
                Cadastrar
              </AppButton>
            </Stack>
          </Box>

          <Typography textAlign="center">
            Já possui conta?{" "}
            <Link component={RouterLink} to="/login">
              Entrar
            </Link>
          </Typography>
        </Stack>
      </Paper>
    </Container>
  );
}
