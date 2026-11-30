
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { Alert, Paper } from "@mui/material";

import { PageLayout } from "../components/templates/PageLayout";
import { ProductForm } from "../components/organisms/ProductForm";
import { useAuth } from "../contexts/AuthContext";
import { api } from "../services/api";
import type { Product } from "../types";

export function ProductEditorPage() {
  const { id } = useParams();
  const { token } = useAuth();
  const navigate = useNavigate();

  const [product, setProduct] = useState<Product | undefined>();
  const [erro, setErro] = useState("");
  const [loading, setLoading] = useState(Boolean(id));

  useEffect(() => {
    const loadProduct = async () => {
      if (!id || !token) {
        setLoading(false);
        return;
      }

      try {
        const products = await api.getProducts(token);
        const found = products.find((item) => item.id === id);

        if (!found) {
          setErro("Produto não encontrado.");
        } else {
          setProduct(found);
        }
      } catch {
        setErro("Não foi possível carregar o produto.");
      } finally {
        setLoading(false);
      }
    };

    void loadProduct();
  }, [id, token]);

  const handleSubmit = async (
    values: Omit<Product, "id">
  ) => {
    if (!token) return;

    try {
      if (id && product) {
        await api.updateProduct(token, {
          ...values,
          id: product.id,
        });
      } else {
        await api.createProduct(token, values);
      }

      navigate("/produtos");
    } catch {
      setErro("Não foi possível salvar o produto.");
    }
  };

  return (
    <PageLayout title={id ? "Editar produto" : "Novo produto"}>
      {erro && <Alert severity="error" sx={{ mb: 2 }}>{erro}</Alert>}

      {loading ? (
        <Alert severity="info">Carregando produto...</Alert>
      ) : (
        <Paper sx={{ p: 3 }}>
          <ProductForm
            initialProduct={product}
            onSubmit={handleSubmit}
            submitLabel={id ? "Salvar alterações" : "Cadastrar produto"}
          />
        </Paper>
      )}
    </PageLayout>
  );
}
