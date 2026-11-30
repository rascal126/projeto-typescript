export interface User {
  id: string;
  nome: string;
  email: string;
}

export interface Product {
  id: string;
  nome: string;
  descricao: string;
  preco: number;
  categoria: string;
}

export interface AuthResponse {
  token: string;
  usuario: User;
}

export type ThemeMode = "light" | "dark";