
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Alert,
  Button,
  Card,
  CardContent,
  CardActions,
  Grid,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import { PageLayout } from "../components/templates/PageLayout";
import { useAuth } from "../contexts/AuthContext";
import { api } from "../services/api";
import type { Product } from "../types";

export function ProductsPage() {
  const { token } = useAuth();
  const navigate = useNavigate();

  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [erro, setErro] = useState("");

  const loadProducts = async () => {
    if (!token) return;

    try {
      const result = await api.getProducts(token);
      setProducts(result);
    } catch {
      setErro("Não foi possível carregar os produtos.");
    }
  };

  useEffect(() => {
    void loadProducts();
  }, [token]);

  const handleDelete = async (id: string) => {
    if (!token) return;

    const confirmar = window.confirm(
      "Deseja realmente excluir este produto?"
    );

    if (!confirmar) return;

    try {
      await api.deleteProduct(token, id);
      setProducts((current) =>
        current.filter((product) => product.id !== id)
      );
    } catch {
      setErro("Não foi possível excluir o produto.");
    }
  };

  const filteredProducts = products.filter((product) => {
    const term = search.toLowerCase();

    return (
      product.nome.toLowerCase().includes(term) ||
      product.categoria.toLowerCase().includes(term)
    );
  });

  return (
    <PageLayout title="Produtos">
      <Stack spacing={3}>
        {erro && <Alert severity="error">{erro}</Alert>}

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
        >
          <TextField
            label="Pesquisar produto ou categoria"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            fullWidth
          />

          <Button
            variant="contained"
            onClick={() => navigate("/produtos/novo")}
          >
            Novo produto
          </Button>
        </Stack>

        {filteredProducts.length === 0 ? (
          <Typography>
            Nenhum produto encontrado.
          </Typography>
        ) : (
          <Grid container spacing={2}>
            {filteredProducts.map((product) => (
              <Grid item xs={12} sm={6} md={4} key={product.id}>
                <Card>
                  <CardContent>
                    <Typography variant="h6">
                      {product.nome}
                    </Typography>

                    <Typography color="text.secondary">
                      {product.categoria}
                    </Typography>

                    <Typography sx={{ mt: 1 }}>
                      {product.descricao}
                    </Typography>

                    <Typography
                      variant="h6"
                      sx={{ mt: 2 }}
                    >
                      {product.preco.toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                      })}
                    </Typography>
                  </CardContent>

                  <CardActions>
                    <Button
                      onClick={() =>
                        navigate(`/produtos/editar/${product.id}`)
                      }
                    >
                      Editar
                    </Button>

                    <Button
                      color="error"
                      onClick={() => void handleDelete(product.id)}
                    >
                      Excluir
                    </Button>
                  </CardActions>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
      </Stack>
    </PageLayout>
  );
}
