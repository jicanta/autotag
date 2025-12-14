import React, { useState } from "react";
import { View } from "./types";
import { Button, Badge } from "./ui";
import {
  LayoutDashboard,
  Package,
  BarChart3,
  Settings,
  ChevronDown,
  ChevronRight,
  Eye,
  DollarSign,
  FileText,
  Settings2,
  Users,
} from "lucide-react";

interface SidebarProps {
  currentView: View;
  onNavigate: (view: View) => void;
}

const MenuLabel: React.FC<{ active?: boolean; onClick?: () => void; icon: React.ReactNode; label: string }>
  = ({ active, onClick, icon, label, children }) => (
    <button
      onClick={onClick}
      className={`w-full flex items-center justify-between rounded-lg px-3 py-2 transition-colors ${
        active ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-accent"
      }`}
    >
      <div className="flex items-center gap-2">{icon}<span>{label}</span></div>
      {children}
    </button>
  );

export const Sidebar: React.FC<SidebarProps> = ({ currentView, onNavigate }) => {
  const [productsExpanded, setProductsExpanded] = useState(true);
  const [reportsExpanded, setReportsExpanded] = useState(false);
  const [configExpanded, setConfigExpanded] = useState(false);

  const renderSubItem = (view: View, label: string) => (
    <button
      onClick={() => onNavigate(view)}
      className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
        currentView === view ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-accent"
      }`}
      style={{ fontSize: "14px" }}
    >
      {label}
    </button>
  );

  return (
    <aside className="w-64 bg-card border-r border-border flex flex-col">
      <div className="p-6 border-b border-border">
        <h1 className="text-primary">Autotag</h1>
        <p className="text-muted-foreground mt-1" style={{ fontSize: "14px", fontWeight: 400 }}>
          Optimización inteligente de eCommerce
        </p>
      </div>

      <nav className="flex-1 p-4 overflow-y-auto space-y-2">
        <MenuLabel
          active={currentView === "overview"}
          onClick={() => onNavigate("overview")}
          icon={<LayoutDashboard className="size-4" />}
          label="Panel General"
        />

        <div>
          <MenuLabel
            active={currentView.startsWith("products")}
            onClick={() => {
              setProductsExpanded((p) => !p);
              if (!currentView.startsWith("products")) onNavigate("products-catalog");
            }}
            icon={<Package className="size-4" />}
            label="Catálogo"
          >
            {productsExpanded ? <ChevronDown className="size-4" /> : <ChevronRight className="size-4" />}
          </MenuLabel>
          {productsExpanded && (
            <div className="mt-1 ml-1 space-y-1">
              {renderSubItem("products-catalog", "Catálogo General")}
              {renderSubItem("products-competition", "Monitoreo de Competencia")}
              {renderSubItem("products-pricing", "Optimización de Precios")}
              {renderSubItem("products-quality", "Calidad de Publicaciones")}
            </div>
          )}
        </div>

        <div>
          <MenuLabel
            active={currentView.startsWith("reports")}
            onClick={() => {
              setReportsExpanded((p) => !p);
              if (!currentView.startsWith("reports")) onNavigate("reports-performance");
            }}
            icon={<BarChart3 className="size-4" />}
            label="Reportes"
          >
            {reportsExpanded ? <ChevronDown className="size-4" /> : <ChevronRight className="size-4" />}
          </MenuLabel>
          {reportsExpanded && (
            <div className="mt-1 ml-1 space-y-1">
              {renderSubItem("reports-performance", "Análisis de Performance")}
              {renderSubItem("reports-impact", "Impacto de Precios")}
              {renderSubItem("reports-scenarios", "Simulador de Escenarios")}
            </div>
          )}
        </div>

        <div>
          <MenuLabel
            active={currentView.startsWith("config")}
            onClick={() => {
              setConfigExpanded((p) => !p);
              if (!currentView.startsWith("config")) onNavigate("config-connections");
            }}
            icon={<Settings className="size-4" />}
            label="Configuración"
          >
            {configExpanded ? <ChevronDown className="size-4" /> : <ChevronRight className="size-4" />}
          </MenuLabel>
          {configExpanded && (
            <div className="mt-1 ml-1 space-y-1">
              {renderSubItem("config-connections", "Cuentas y Conexiones")}
              {renderSubItem("config-business", "Datos de Negocio")}
              {renderSubItem("config-strategy", "Estrategia de Pricing")}
              {renderSubItem("config-notifications", "Notificaciones")}
              {renderSubItem("config-users", "Usuarios y Permisos")}
            </div>
          )}
        </div>

        <MenuLabel
          active={false}
          onClick={() => onNavigate("products-pricing")}
          icon={<DollarSign className="size-4" />}
          label="Repricing"
        />
        <MenuLabel
          active={false}
          onClick={() => onNavigate("products-quality")}
          icon={<Eye className="size-4" />}
          label="Publicaciones"
        />
        <MenuLabel
          active={false}
          onClick={() => onNavigate("reports-scenarios")}
          icon={<FileText className="size-4" />}
          label="Simulador"
        />
      </nav>

      <div className="p-4 border-t border-border">
        <div className="bg-accent rounded-lg p-3">
          <p style={{ fontSize: "12px", fontWeight: 500 }}>💡 Tip del día</p>
          <p style={{ fontSize: "12px", fontWeight: 400 }}>
            Ajusta precios según la demanda para maximizar ventas
          </p>
        </div>
        <div className="mt-3 flex items-center gap-2 text-muted-foreground" style={{ fontSize: "12px" }}>
          <Settings2 className="size-4" />
          <span>Personaliza todo desde Configuración</span>
        </div>
        <div className="mt-2 flex items-center gap-2 text-muted-foreground" style={{ fontSize: "12px" }}>
          <Users className="size-4" />
          <Badge variant="outline">Equipo multiusuario</Badge>
        </div>
      </div>
    </aside>
  );
};
