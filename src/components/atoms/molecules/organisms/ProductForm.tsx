import { useEffect, useState, type FormEvent } from "react";

import {
  Box,
  Button,
  Stack,
  Typography,
} from "@mui/material";

import { FormField } from "../molecules/FormField";
import type { Product } from "../../types";

interface ProductFormProps {
  initialProduct?: Product;
  onSubmit: (product: Omit<Product, "id">) => void;
  submitLabel: string;
}

export function ProductForm({
  initialProduct,
  onSubmit,
  submitLabel,
}: ProductFormProps) {
  const [nome, setNome] = useState(initialProduct?.nome ?? "");
  const [descricao, setDescricao] = useState(
    initialProduct?.descricao ?? ""
  );
  const [preco, setPreco] = useState(
    initialProduct?.preco?.toString() ?? ""
  );
  const [categoria, setCategoria] = useState(
    initialProduct?.categoria ?? ""
  );

  useEffect(() => {
    setNome(initialProduct?.nome ?? "");
    setDescricao(initialProduct?.descricao ?? "");
    setPreco(initialProduct?.preco?.toString() ?? "");
    setCategoria(initialProduct?.categoria ?? "");
  }, [initialProduct]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const valor = Number(preco);

    if (!nome.trim() || !descricao.trim() || !categoria.trim()) {
      return;
    }

    if (!Number.isFinite(valor) || valor <= 0) {
      return;
    }

    onSubmit({
      nome: nome.trim(),
      descricao: descricao.trim(),
      preco: valor,
      categoria: categoria.trim(),
    });
  };

  return (
    <Box component="form" onSubmit={handleSubmit}>
      <Stack spacing={2}>
        <Typography variant="h5">
          {submitLabel}
        </Typography>

        <FormField
          label="Nome do produto"
          value={nome}
          onChange={(event) => setNome(event.target.value)}
          required
        />

        <FormField
          label="Descrição"
          value={descricao}
          onChange={(event) => setDescricao(event.target.value)}
          multiline
          rows={3}
          required
        />

        <FormField
          label="Preço"
          type="number"
          value={preco}
          onChange={(event) => setPreco(event.target.value)}
          inputProps={{ min: 0.01, step: 0.01 }}
          required
        />

        <FormField
          label="Categoria"
          value={categoria}
          onChange={(event) => setCategoria(event.target.value)}
          required
        />

        <Button type="submit" variant="contained">
          {submitLabel}
        </Button>
      </Stack>
    </Box>
  );
}