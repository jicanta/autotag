import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
  ApiProduct,
  CreateProductPayload,
  createProduct as createProductRequest,
  fetchProducts,
  loginRequest,
  registerRequest,
} from "../api/client";
import { products as mockProducts, Product } from "./mockData";

type DataSource = "mock" | "backend";

interface UserSession {
  email: string;
  isMock: boolean;
  token?: string;
}

interface DataContextValue {
  user: UserSession | null;
  source: DataSource;
  products: Product[];
  loading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, fullName?: string) => Promise<void>;
  createProduct: (payload: CreateProductPayload) => Promise<void>;
  logout: () => void;
  refreshProducts: () => Promise<void>;
}

const DataContext = createContext<DataContextValue | undefined>(undefined);

const mapApiProductToProduct = (p: ApiProduct): Product => {
  const margin = p.price > 0 ? Math.round((p.price * 0.3 / p.price) * 100) : 0;
  return {
    id: p.id,
    name: p.name,
    sku: p.sku,
    category: p.tags[0] || "General",
    channel: p.channel === "web" ? "Shopify" : p.channel === "marketplace" ? "Mercado Libre" : "Amazon",
    price: p.price,
    cost: Number((p.price * 0.7).toFixed(2)),
    stock: p.stock,
    sales30d: 0,
    margin,
    quality: 92,
    tags: p.tags,
  };
};

const SESSION_KEY = "autotag_session";

const readStoredSession = (): UserSession | null => {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(SESSION_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as UserSession;
  } catch {
    return null;
  }
};

const persistSession = (session: UserSession | null) => {
  if (typeof window === "undefined") return;
  if (session) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  } else {
    localStorage.removeItem(SESSION_KEY);
  }
};

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserSession | null>(() => readStoredSession());
  const [products, setProducts] = useState<Product[]>(
    () => {
      const session = readStoredSession();
      if (session?.isMock) return mockProducts;
      return [];
    }
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const source: DataSource = user?.isMock || !user ? "mock" : "backend";

  const refreshProducts = useCallback(async () => {
    if (!user || user.isMock) {
      setProducts(user?.isMock ? mockProducts : []);
      return;
    }
    if (!user.token) return;

    setLoading(true);
    setError(null);
    try {
      const apiProducts = await fetchProducts(user.token);
      setProducts(apiProducts.map(mapApiProductToProduct));
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudieron cargar los productos");
    } finally {
      setLoading(false);
    }
  }, [user]);

  const login = useCallback(async (email: string, password: string) => {
    setError(null);

    // Special mock shortcut
    if (email === "admin" && password === "admin") {
      const session = { email, isMock: true };
      setUser(session);
      persistSession(session);
      setProducts(mockProducts);
      return;
    }

    setLoading(true);
    try {
      const res = await loginRequest(email, password);
      const session = { email, isMock: false, token: res.access_token };
      setUser(session);
      persistSession(session);
      setProducts([]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo iniciar sesión");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const register = useCallback(async (email: string, password: string, fullName?: string) => {
    setError(null);
    setLoading(true);
    try {
      await registerRequest({ email, password, full_name: fullName });
      const res = await loginRequest(email, password);
      const session = { email, isMock: false, token: res.access_token };
      setUser(session);
      persistSession(session);
      setProducts([]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo registrar el usuario");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const createProduct = useCallback(
    async (payload: CreateProductPayload) => {
      if (!user || user.isMock || !user.token) {
        throw new Error("Necesitas estar conectado al backend para crear productos");
      }

      setError(null);
      setLoading(true);
      try {
        const created = await createProductRequest(user.token, payload);
        setProducts((prev) => [mapApiProductToProduct(created), ...prev]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo crear el producto");
      throw err;
    } finally {
      setLoading(false);
    }
    },
    [user]
  );

  const logout = useCallback(() => {
    setUser(null);
    persistSession(null);
    setProducts([]);
    setError(null);
  }, []);

  useEffect(() => {
    if (user && !user.isMock) {
      refreshProducts();
    } else {
      setProducts(mockProducts);
    }
  }, [user, refreshProducts]);

  const value = useMemo(
    () => ({
      user,
      source,
      products,
      loading,
      error,
      login,
      register,
      createProduct,
      logout,
      refreshProducts,
    }),
    [user, source, products, loading, error, login, register, createProduct, logout, refreshProducts]
  );

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};

export const useDataContext = () => {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error("useDataContext debe usarse dentro de DataProvider");
  return ctx;
};
