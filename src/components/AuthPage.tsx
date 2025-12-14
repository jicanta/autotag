import React, { useEffect, useState } from "react";
import { useDataContext } from "./DataContext";
import { Button, Card, Input, Badge } from "./ui";
import { Sparkles, ShieldCheck, LockKeyhole, ArrowLeft } from "lucide-react";

interface AuthPageProps {
  startMode?: "login" | "register";
  onBack?: () => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({ startMode = "login", onBack }) => {
  const { login, register, loading, error } = useDataContext();
  const [mode, setMode] = useState<"login" | "register">(startMode);
  const [email, setEmail] = useState("admin@example.com");
  const [password, setPassword] = useState("admin123");
  const [fullName, setFullName] = useState("");
  const [localError, setLocalError] = useState<string | null>(null);

  useEffect(() => {
    setMode(startMode);
  }, [startMode]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    try {
      if (mode === "login") {
        await login(email, password);
      } else {
        await register(email, password, fullName);
      }
    } catch (err) {
      setLocalError(err instanceof Error ? err.message : "Error al procesar");
    }
  };

  const useDemo = async () => {
    setLocalError(null);
    try {
      await login("admin", "admin");
    } catch (err) {
      setLocalError(err instanceof Error ? err.message : "No se pudo entrar al demo");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white flex items-center justify-center px-6 py-10">
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-3 py-1 text-sm">
            <Sparkles className="size-4 text-amber-300" />
            <span>Control total de tu catálogo</span>
          </div>
          <h1 className="text-4xl font-semibold leading-tight">
            Autotag: pricing, catálogo y monitoreo en un solo lugar.
          </h1>
          <p className="text-slate-200/80 text-lg">
            Crea tu cuenta para cargar tus SKUs, conectar canales y optimizar precios con insights accionables.
          </p>
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary">Multiusuario</Badge>
            <Badge variant="secondary">Conexiones Shopify / Mercado Libre</Badge>
            <Badge variant="secondary">Alertas inteligentes</Badge>
          </div>
          <Card className="bg-white/10 border-white/10 text-white p-4 space-y-2">
            <div className="flex items-center gap-2 text-amber-200">
              <ShieldCheck className="size-4" />
              <span>Datos seguros con autenticación por token</span>
            </div>
            <div className="flex items-center gap-2 text-amber-200">
              <LockKeyhole className="size-4" />
              <span>Administra tus propios SKUs y productos</span>
            </div>
          </Card>
        </div>

        <Card className="p-6 bg-white text-slate-900 shadow-2xl">
          {onBack && (
            <button
              onClick={onBack}
              className="flex items-center text-sm text-slate-500 hover:text-slate-900 mb-3"
            >
              <ArrowLeft className="size-4 mr-1" /> Volver
            </button>
          )}
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-slate-500">Bienvenido</p>
              <h3 className="text-xl font-semibold">{mode === "login" ? "Inicia sesión" : "Crea tu cuenta"}</h3>
            </div>
            <div className="flex gap-2">
              <Button
                type="button"
                variant={mode === "login" ? "default" : "outline"}
                onClick={() => setMode("login")}
              >
                Ingresar
              </Button>
              <Button
                type="button"
                variant={mode === "register" ? "default" : "outline"}
                onClick={() => setMode("register")}
              >
                Registrarse
              </Button>
            </div>
          </div>

          <form className="space-y-3" onSubmit={handleSubmit}>
            {mode === "register" && (
              <Input
                placeholder="Nombre"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
            )}
            <Input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Procesando..." : mode === "login" ? "Entrar" : "Crear cuenta"}
            </Button>
            <Button type="button" variant="outline" className="w-full" onClick={useDemo} disabled={loading}>
              Probar demo rápido (admin / admin)
            </Button>
            {(error || localError) && (
              <p className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-md p-2">
                {localError || error}
              </p>
            )}
          </form>
          <p className="text-xs text-slate-500 mt-4">
            Al continuar, aceptas usar esta versión previa para cargar y gestionar tus SKUs.
          </p>
        </Card>
      </div>
    </div>
  );
};
