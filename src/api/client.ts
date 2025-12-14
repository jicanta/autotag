const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

export interface ApiProduct {
  id: number;
  owner_id: number;
  name: string;
  sku: string;
  price: number;
  currency: string;
  status: string;
  channel: string;
  stock: number;
  tags: string[];
  created_at: string;
  updated_at: string;
}

export interface LoginResponse {
  access_token: string;
  token_type: string;
}

export interface RegisterPayload {
  email: string;
  password: string;
  full_name?: string;
}

export interface CreateProductPayload {
  name: string;
  sku: string;
  price: number;
  currency?: string;
  status?: string;
  channel?: string;
  stock?: number;
  tags?: string[];
}

export async function loginRequest(email: string, password: string): Promise<LoginResponse> {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || "No se pudo iniciar sesión");
  }

  return res.json();
}

export async function fetchProducts(token: string): Promise<ApiProduct[]> {
  const res = await fetch(`${API_URL}/products`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || "No se pudieron cargar los productos");
  }

  return res.json();
}

export async function registerRequest(payload: RegisterPayload) {
  const res = await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || "No se pudo registrar el usuario");
  }

  return res.json();
}

export async function createProduct(token: string, payload: CreateProductPayload): Promise<ApiProduct> {
  const res = await fetch(`${API_URL}/products`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      currency: "USD",
      status: "active",
      channel: "web",
      stock: 0,
      tags: [],
      ...payload,
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || "No se pudo crear el producto");
  }

  return res.json();
}
