
import axios from "axios";
import type { AuthResponse, Product, User } from "../../../types";

const localMode = import.meta.env.VITE_USE_LOCAL_MODE === "true";

const http = axios.create({
  baseURL:
    import.meta.env.VITE_API_URL ||
    "https://projeto-node-step-t5i1.vercel.app",
  headers: {
    "Content-Type": "application/json",
  },
});

function read<T>(key: string, fallback: T): T {
  try {
    const value = localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown) {
  localStorage.setItem(key, JSON.stringify(value));
}

export const api = {
  async register(
    nome: string,
    email: string,
    senha: string
  ): Promise<User> {
    if (localMode) {
      const users = read<Array<User & { senha: string }>>(
        "users",
        []
      );

      if (users.some((user) => user.email === email)) {
        throw new Error("Este e-mail já está cadastrado.");
      }

      const user = {
        id: crypto.randomUUID(),
        nome,
        email,
        senha,
      };

      write("users", [...users, user]);

      return {
        id: user.id,
        nome: user.nome,
        email: user.email,
      };
    }

    const { data } = await http.post("/usuarios", {
      nome,
      email,
      senha,
    });

    return data.usuario ?? data;
  },

  async login(
    email: string,
    senha: string
  ): Promise<AuthResponse> {
    if (localMode) {
      const users = read<Array<User & { senha: string }>>(
        "users",
        []
      );

      const user = users.find(
        (item) => item.email === email && item.senha === senha
      );

      if (!user) {
        throw new Error("E-mail ou senha incorretos.");
      }

      return {
        token: "local-token",
        usuario: {
          id: user.id,
          nome: user.nome,
          email: user.email,
        },
      };
    }

    const { data } = await http.post("/usuarios/login", {
      email,
      senha,
    });

    return {
      token: data.token,
      usuario: data.usuario ?? data.user,
    };
  },

  async getProducts(token: string): Promise<Product[]> {
    if (localMode) {
      return read<Product[]>("products", []);
    }

    const { data } = await http.get("/produtos", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return Array.isArray(data) ? data : data.produtos ?? [];
  },

  async createProduct(
    token: string,
    product: Omit<Product, "id">
  ): Promise<Product> {
    if (localMode) {
      const products = read<Product[]>("products", []);

      const created: Product = {
        ...product,
        id: crypto.randomUUID(),
      };

      write("products", [...products, created]);

      return created;
    }

    const { data } = await http.post("/produtos", product, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return data.produto ?? data;
  },

  async updateProduct(
    token: string,
    product: Product
  ): Promise<Product> {
    if (localMode) {
      const products = read<Product[]>("products", []).map(
        (item) => item.id === product.id ? product : item
      );

      write("products", products);
      return product;
    }

    const { data } = await http.put(
      `/produtos/${product.id}`,
      product,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return data.produto ?? data;
  },

  async deleteProduct(token: string, id: string): Promise<void> {
    if (localMode) {
      const products = read<Product[]>("products", []).filter(
        (item) => item.id !== id
      );

      write("products", products);
      return;
    }

    await http.delete(`/produtos/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },
};
