import React, { useMemo, useState } from "react";
import { Sidebar } from "./Sidebar";
import { DashboardOverview } from "./DashboardOverview";
import { Products } from "./Products";
import { CompetitionMonitor } from "./CompetitionMonitor";
import { PriceOptimization } from "./PriceOptimization";
import { PublicationQuality } from "./PublicationQuality";
import { Reports } from "./Reports";
import { Configuration } from "./Configuration";
import { View } from "./types";
import { Badge, Button } from "./ui";
import { Bell, Calendar, Download } from "lucide-react";
import { useDataContext } from "./DataContext";

export const Dashboard: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>("overview");
  const { user, source, logout } = useDataContext();

  const breadcrumbs = useMemo(() => {
    const map: Record<View, string> = {
      overview: "Panel General",
      "products": "Catálogo",
      "products-catalog": "Catálogo > General",
      "products-competition": "Catálogo > Competencia",
      "products-pricing": "Catálogo > Pricing",
      "products-quality": "Catálogo > Calidad",
      reports: "Reportes",
      "reports-performance": "Reportes > Performance",
      "reports-impact": "Reportes > Impacto",
      "reports-scenarios": "Reportes > Escenarios",
      config: "Configuración",
      "config-connections": "Configuración > Conexiones",
      "config-business": "Configuración > Negocio",
      "config-strategy": "Configuración > Estrategia",
      "config-notifications": "Configuración > Notificaciones",
      "config-users": "Configuración > Usuarios",
    };
    return map[currentView];
  }, [currentView]);

  const renderView = () => {
    if (currentView === "overview") return <DashboardOverview />;
    if (currentView === "products-competition") return <CompetitionMonitor />;
    if (currentView === "products-pricing") return <PriceOptimization />;
    if (currentView === "products-quality") return <PublicationQuality />;
    if (currentView.startsWith("products")) return <Products initialTab={currentView} />;
    if (currentView.startsWith("reports")) return <Reports initialTab={currentView} />;
    if (currentView.startsWith("config")) return <Configuration initialTab={currentView} />;
    return <DashboardOverview />;
  };

  return (
    <div className="min-h-screen flex bg-background text-foreground">
      <Sidebar currentView={currentView} onNavigate={setCurrentView} />
      <main className="flex-1 p-8 space-y-6 overflow-y-auto">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-muted-foreground" style={{ fontSize: "14px" }}>{breadcrumbs}</p>
            <h1>Autotag Control Center</h1>
          </div>
          <div className="flex flex-col gap-2 w-full max-w-xl">
            <div className="flex items-center gap-3 justify-end">
              <div className="text-right">
                <p className="text-xs text-muted-foreground">Fuente de datos</p>
                <p className="text-sm font-medium">
                  {source === "mock" ? "Mock local (admin:admin)" : "Backend FastAPI"}
                </p>
              </div>
              <Button variant="outline">
                <Calendar className="size-4 mr-2" />
                Últimos 7 días
              </Button>
              <Button variant="outline">
                <Download className="size-4 mr-2" />
                Exportar
              </Button>
              <Button className="relative">
                <Bell className="size-4 mr-2" />
                Alertas
                <Badge className="absolute -top-2 -right-2" variant="destructive">4</Badge>
              </Button>
            </div>
            <div className="flex items-center gap-3 justify-end">
              <div className="text-right">
                <p className="text-xs text-muted-foreground">Sesión</p>
                <p className="text-sm font-medium">{user?.email}</p>
              </div>
              <Button variant="outline" onClick={logout}>
                Salir
              </Button>
            </div>
          </div>
        </div>
        {renderView()}
      </main>
    </div>
  );
};
