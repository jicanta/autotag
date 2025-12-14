import React, { useEffect, useState } from "react";
import { View } from "./types";
import { Card, Button, Tabs, TabsList, TabsTrigger, TabsContent } from "./ui";
import { Calendar, Download } from "lucide-react";
import { BarChart, Bar, ResponsiveContainer, CartesianGrid, XAxis, YAxis, Tooltip, Legend, LineChart, Line } from "recharts";

interface ReportsProps {
  initialTab: View;
}

const getTabValue = (tab: View) => {
  if (tab === "reports-performance" || tab === "reports") return "performance";
  if (tab === "reports-impact") return "impact";
  if (tab === "reports-scenarios") return "scenarios";
  return "performance";
};

const performanceData = [
  { mes: "Ene", ventas: 120, margen: 24 },
  { mes: "Feb", ventas: 140, margen: 26 },
  { mes: "Mar", ventas: 180, margen: 28 },
  { mes: "Abr", ventas: 210, margen: 30 },
];

const impactData = [
  { nombre: "Regla margen", uplift: 8 },
  { nombre: "Match competidor", uplift: 12 },
  { nombre: "Premium", uplift: 5 },
];

export const Reports: React.FC<ReportsProps> = ({ initialTab }) => {
  const [activeTab, setActiveTab] = useState(getTabValue(initialTab));

  useEffect(() => {
    setActiveTab(getTabValue(initialTab));
  }, [initialTab]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1>Reportes y Simulaciones</h1>
        <div className="flex gap-2">
          <Button variant="outline"><Calendar className="size-4 mr-2" /> Últimos 30 días</Button>
          <Button variant="outline"><Download className="size-4 mr-2" /> Exportar</Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="mb-4">
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="impact">Impacto de precios</TabsTrigger>
          <TabsTrigger value="scenarios">Simulador</TabsTrigger>
        </TabsList>

        <TabsContent value="performance">
          <Card className="p-4">
            <h3 className="mb-3">Evolución ventas y margen</h3>
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                <XAxis dataKey="mes" style={{ fontSize: "12px" }} />
                <YAxis yAxisId="left" style={{ fontSize: "12px" }} />
                <YAxis yAxisId="right" orientation="right" style={{ fontSize: "12px" }} />
                <Tooltip />
                <Legend />
                <Line yAxisId="left" type="monotone" dataKey="ventas" stroke="#3b82f6" strokeWidth={2} name="Ventas" />
                <Line yAxisId="right" type="monotone" dataKey="margen" stroke="#10b981" strokeWidth={2} name="Margen" />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </TabsContent>

        <TabsContent value="impact">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card className="p-4">
              <h3 className="mb-3">Impacto por regla</h3>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={impactData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                  <XAxis dataKey="nombre" style={{ fontSize: "12px" }} />
                  <YAxis style={{ fontSize: "12px" }} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="uplift" fill="#8b5cf6" name="Uplift %" />
                </BarChart>
              </ResponsiveContainer>
            </Card>
            <Card className="p-4 bg-green-50 border-green-200">
              <h3 className="mb-2">Hallazgos</h3>
              <ul className="list-disc pl-5 space-y-1" style={{ fontSize: "14px" }}>
                <li>Regla de match competidor genera el mayor uplift</li>
                <li>Mantener premium en best sellers sostiene margen</li>
                <li>Oportunidad: aumentar frecuencia de updates a diario</li>
              </ul>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="scenarios">
          <Card className="p-4">
            <h3 className="mb-3">Simulador rápido</h3>
            <p className="text-muted-foreground" style={{ fontSize: "14px" }}>Ve al módulo de Optimización de precios para un simulador completo.</p>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};
